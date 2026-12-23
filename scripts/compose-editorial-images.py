#!/usr/bin/env python3
"""Create Coompass editorial publication assets from founder-approved artwork.

The source image is treated as immutable. This script only crops, resizes,
compresses and applies official branding. It does not recolour or regenerate artwork.
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import tempfile
from dataclasses import dataclass
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
LOGO_DIR = ROOT / "scripts/brand/logos"
# Filenames do not describe lettering colour. Inspected visual content:
# black-nobg = transparent with white lettering; white-nobg = transparent with dark lettering.
LOGO_FILES = {
    "white-lettering": LOGO_DIR / "coompass-logo-black-nobg.svg",
    "dark-lettering": LOGO_DIR / "coompass-logo-white-nobg.svg",
    "white-lettering-solid": LOGO_DIR / "coompass-logo-black-bg.svg",
    "dark-lettering-solid": LOGO_DIR / "coompass-logo-white-bg.svg",
}
FONT_DIR = ROOT / "scripts/brand/fonts"
FONT_FILES = {
    "roboto": {
        "regular": FONT_DIR / "Roboto-Regular.ttf",
        "medium": FONT_DIR / "Roboto-Medium.ttf",
    }
}
FOREST = (16, 36, 31, 255)
MINT = (147, 234, 193, 255)
OFFWHITE = (247, 248, 246, 255)
WHITE = (255, 255, 255, 255)
DARK_LETTERING = (27, 27, 27, 255)
HERO_MAX = (1800, 1200)
HERO_RATIO = 3 / 2
OG_SIZE = (1200, 630)
OG_RATIO = 1200 / 630
HIGHLIGHTS = {
    "mint": {"background": MINT, "text": FOREST},
    "forest": {"background": FOREST, "text": OFFWHITE},
}


@dataclass
class OgConfig:
    logo: str = "auto"
    highlight: str = "auto"
    headline_max_width: int = 792
    font_family: str = "roboto"
    font_weight: str = "medium"
    font_size_max: int = 58
    font_size_min: int = 54
    line_height: float = 1.12
    letter_spacing: float = 0.0
    highlight_pad_x: int = 12
    highlight_pad_y: int = 4
    highlight_gap: int = 6
    highlight_radius: int = 1
    margin: int = 64
    logo_width: int = 210
    url_size: int = 22
    url_weight: str = "medium"
    url_pad_x: int = 10
    url_pad_y: int = 4


def load_font(size: int, weight: str = "medium", family: str = "roboto") -> ImageFont.FreeTypeFont:
    try:
        path = FONT_FILES[family][weight]
    except KeyError as error:
        raise ValueError(f"Unsupported Open Graph font {family} {weight}.") from error
    if not path.exists():
        raise FileNotFoundError(f"Missing licensed Open Graph font: {path}")
    return ImageFont.truetype(str(path), size=size)


def text_width(text: str, font: ImageFont.FreeTypeFont, tracking: float = 0.0) -> float:
    if not text:
        return 0.0
    width = sum(font.getlength(char) for char in text)
    if len(text) > 1:
        width += tracking * (len(text) - 1)
    return width


def draw_text(
    draw: ImageDraw.ImageDraw,
    position: tuple[float, float],
    text: str,
    font: ImageFont.FreeTypeFont,
    fill: tuple[int, int, int, int],
    tracking: float = 0.0,
) -> None:
    if tracking == 0:
        draw.text(position, text, font=font, fill=fill)
        return
    x, y = position
    for char in text:
        draw.text((x, y), char, font=font, fill=fill)
        x += font.getlength(char) + tracking


def crop_to_ratio(image: Image.Image, ratio: float, focus_x: float = 0.5, focus_y: float = 0.5) -> Image.Image:
    source = image.convert("RGB")
    width, height = source.size
    current = width / height
    if abs(current - ratio) < 0.01:
        return source
    if current > ratio:
        new_width = round(height * ratio)
        left = round((width - new_width) * focus_x)
        left = max(0, min(left, width - new_width))
        return source.crop((left, 0, left + new_width, height))
    new_height = round(width / ratio)
    top = round((height - new_height) * focus_y)
    top = max(0, min(top, height - new_height))
    return source.crop((0, top, width, top + new_height))


def maybe_downscale(image: Image.Image, max_size: tuple[int, int]) -> Image.Image:
    if image.width <= max_size[0] and image.height <= max_size[1]:
        return image
    scale = min(max_size[0] / image.width, max_size[1] / image.height)
    return image.resize((round(image.width * scale), round(image.height * scale)), Image.Resampling.LANCZOS)


def relative_luminance(color: tuple[int, ...]) -> float:
    def channel(value: int) -> float:
        scaled = value / 255
        return scaled / 12.92 if scaled <= 0.04045 else ((scaled + 0.055) / 1.055) ** 2.4

    red, green, blue = color[:3]
    return 0.2126 * channel(red) + 0.7152 * channel(green) + 0.0722 * channel(blue)


def contrast_ratio(first: tuple[int, ...], second: tuple[int, ...]) -> float:
    lighter, darker = sorted((relative_luminance(first), relative_luminance(second)), reverse=True)
    return (lighter + 0.05) / (darker + 0.05)


def region_pixels(image: Image.Image, box: tuple[int, int, int, int]) -> list[tuple[int, int, int]]:
    sample = image.crop(box).convert("RGB")
    return list(sample.getdata())


def median_color(pixels: list[tuple[int, int, int]]) -> tuple[int, int, int]:
    if not pixels:
        return (128, 128, 128)
    channels = list(zip(*pixels))
    return tuple(sorted(channel)[len(channel) // 2] for channel in channels)  # type: ignore[return-value]


def luminance_spread(pixels: list[tuple[int, int, int]]) -> float:
    values = sorted(relative_luminance(pixel) for pixel in pixels)
    if not values:
        return 0.0
    low = values[len(values) // 10]
    high = values[(9 * len(values)) // 10]
    return high - low


def wrap_headline(text: str, font: ImageFont.FreeTypeFont, max_width: int, tracking: float = 0.0) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = word if not current else f"{current} {word}"
        if text_width(candidate, font, tracking) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def save_webp(image: Image.Image, output: Path, target_bytes: int = 250_000) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    quality = 86
    while quality >= 64:
        image.save(output, "WEBP", quality=quality, method=6)
        if output.stat().st_size <= target_bytes or quality == 64:
            break
        quality -= 4


def save_jpeg(image: Image.Image, output: Path, target_bytes: int = 300_000) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    quality = 88
    while quality >= 70:
        image.save(output, "JPEG", quality=quality, optimize=True, progressive=True)
        if output.stat().st_size <= target_bytes or quality == 70:
            break
        quality -= 4


def rasterize_logo(variant: str, width: int) -> Image.Image:
    source = LOGO_FILES[variant]
    magick = shutil.which("magick") or shutil.which("convert")
    if not magick:
        raise RuntimeError("ImageMagick is required to rasterize official SVG logos.")
    with tempfile.TemporaryDirectory() as tmp:
        output = Path(tmp) / f"{variant}.png"
        command = [
            magick,
            "-background",
            "none",
            "-density",
            "192",
            str(source),
            "-resize",
            f"{width}x",
            str(output),
        ]
        subprocess.run(command, check=True, capture_output=True)
        logo = Image.open(output).convert("RGBA")
        bbox = logo.getbbox()
        if bbox:
            logo = logo.crop(bbox)
        if logo.width != width:
            height = max(1, round(logo.height * (width / logo.width)))
            logo = logo.resize((width, height), Image.Resampling.LANCZOS)
        return logo


def choose_logo_variant(canvas: Image.Image, box: tuple[int, int, int, int], override: str) -> str:
    if override != "auto":
        return override
    pixels = region_pixels(canvas, box)
    background = median_color(pixels)
    white_contrast = contrast_ratio(WHITE, background)
    dark_contrast = contrast_ratio(DARK_LETTERING, background)
    mixed = luminance_spread(pixels) > 0.28
    if mixed:
        return "white-lettering" if white_contrast >= dark_contrast else "dark-lettering"
    if relative_luminance(background) < 0.45:
        preferred = "white-lettering"
        adequate = white_contrast >= 3.0
    else:
        preferred = "dark-lettering"
        adequate = dark_contrast >= 3.0
    if adequate:
        return preferred
    fallback = "dark-lettering" if preferred == "white-lettering" else "white-lettering"
    fallback_contrast = dark_contrast if fallback == "dark-lettering" else white_contrast
    if fallback_contrast >= 3.0:
        return fallback
    return "white-lettering-solid" if white_contrast >= dark_contrast else "dark-lettering-solid"


def mint_presence(image: Image.Image) -> float:
    sample = image.convert("RGB")
    mintish = 0
    total = 0
    for y in range(0, sample.height, 2):
        for x in range(0, sample.width, 2):
            red, green, blue = sample.getpixel((x, y))
            total += 1
            if green > 140 and green > red + 15 and green > blue + 20:
                mintish += 1
    return mintish / max(1, total)


def choose_highlight(canvas: Image.Image, override: str) -> str:
    if override != "auto":
        return override
    return "forest" if mint_presence(canvas) > 0.003 else "mint"


def fit_headline(
    draw: ImageDraw.ImageDraw,
    headline: str,
    explicit_lines: list[str] | None,
    config: OgConfig,
    forced_size: int | None = None,
) -> tuple[ImageFont.FreeTypeFont, list[str], int]:
    max_text_width = config.headline_max_width - (config.highlight_pad_x * 2)
    sizes = [forced_size] if forced_size else range(config.font_size_max, config.font_size_min - 1, -1)
    for size in sizes:
        font = load_font(size, config.font_weight, config.font_family)
        lines = explicit_lines or wrap_headline(headline, font, max_text_width, config.letter_spacing)
        widest = max(text_width(line, font, config.letter_spacing) for line in lines)
        if widest <= max_text_width and 1 <= len(lines) <= 5:
            return font, lines, size
    font = load_font(forced_size or config.font_size_min, config.font_weight, config.font_family)
    lines = explicit_lines or wrap_headline(headline, font, max_text_width, config.letter_spacing)
    return font, lines, forced_size or config.font_size_min


def draw_highlight_strip(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    fill: tuple[int, int, int, int],
    radius: int,
) -> None:
    if radius <= 0:
        draw.rectangle(box, fill=fill)
        return
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def compose_hero(source: Path, output: Path, focus_x: float, focus_y: float) -> None:
    artwork = crop_to_ratio(Image.open(source), HERO_RATIO, focus_x, focus_y)
    hero = maybe_downscale(artwork, HERO_MAX)
    save_webp(hero, output)
    print(f"hero {output} {hero.size[0]}x{hero.size[1]} {output.stat().st_size} bytes")


def compose_og(
    source: Path,
    output: Path,
    headline: str,
    lines: list[str] | None,
    focus_x: float,
    focus_y: float,
    config: OgConfig,
    forced_size: int | None = None,
) -> dict[str, str | int]:
    artwork = crop_to_ratio(Image.open(source), OG_RATIO, focus_x, focus_y)
    canvas = artwork.resize(OG_SIZE, Image.Resampling.LANCZOS).convert("RGBA")
    draw = ImageDraw.Draw(canvas)

    logo_probe = (
        config.margin,
        config.margin - 8,
        config.margin + config.logo_width,
        config.margin + 70,
    )
    logo_variant = choose_logo_variant(canvas, logo_probe, config.logo)
    highlight_name = choose_highlight(canvas, config.highlight)
    highlight = HIGHLIGHTS[highlight_name]

    logo = rasterize_logo(logo_variant, config.logo_width)
    canvas.alpha_composite(logo, (config.margin, config.margin - 4))

    font, headline_lines, font_size = fit_headline(draw, headline, lines, config, forced_size)
    text_top = config.margin + logo.height + 22
    cursor_y = text_top
    for line in headline_lines:
        bbox = draw.textbbox((config.margin, cursor_y), line, font=font)
        strip = (
            bbox[0] - config.highlight_pad_x,
            bbox[1] - config.highlight_pad_y,
            bbox[2] + config.highlight_pad_x,
            bbox[3] + config.highlight_pad_y,
        )
        draw_highlight_strip(draw, strip, highlight["background"], config.highlight_radius)
        draw_text(draw, (config.margin, cursor_y), line, font, highlight["text"], config.letter_spacing)
        cursor_y = max(strip[3] + config.highlight_gap, cursor_y + round(font_size * config.line_height))

    url_font = load_font(config.url_size, config.url_weight, config.font_family)
    url = "coompass.org"
    url_bbox = draw.textbbox((0, 0), url, font=url_font)
    url_width = url_bbox[2] - url_bbox[0]
    url_height = url_bbox[3] - url_bbox[1]
    url_x = OG_SIZE[0] - config.margin - url_width
    url_y = OG_SIZE[1] - config.margin - url_height
    url_text_bbox = draw.textbbox((url_x, url_y), url, font=url_font)
    url_strip = (
        url_text_bbox[0] - config.url_pad_x,
        url_text_bbox[1] - config.url_pad_y,
        url_text_bbox[2] + config.url_pad_x,
        url_text_bbox[3] + config.url_pad_y,
    )
    draw_highlight_strip(draw, url_strip, highlight["background"], config.highlight_radius)
    draw_text(draw, (url_x, url_y), url, url_font, highlight["text"])

    save_jpeg(canvas.convert("RGB"), output)
    print(
        f"og {output} 1200x630 {output.stat().st_size} bytes "
        f"logo={logo_variant} highlight={highlight_name} font={font_size} "
        f"lines={' | '.join(headline_lines)}"
    )
    return {
        "logo": logo_variant,
        "highlight": highlight_name,
        "font_size": font_size,
        "lines": " | ".join(headline_lines),
    }


def parse_lines(value: str | None) -> list[str] | None:
    return value.split("|") if value else None


def build_config(args: argparse.Namespace) -> OgConfig:
    max_width = args.headline_max_width
    if max_width is None:
        max_width = round(OG_SIZE[0] * 0.66)
    max_width = min(max_width, OG_SIZE[0] - (args.margin * 2))
    return OgConfig(
        logo=args.logo,
        highlight=args.highlight,
        headline_max_width=max_width,
        font_family=args.font_family,
        font_weight=args.font_weight,
        font_size_max=args.font_size if args.font_size else args.font_size_max,
        font_size_min=args.font_size if args.font_size else args.font_size_min,
        line_height=args.line_height,
        letter_spacing=args.letter_spacing,
        highlight_pad_x=args.highlight_pad_x,
        highlight_pad_y=args.highlight_pad_y,
        highlight_gap=args.highlight_gap,
        highlight_radius=args.highlight_radius,
        margin=args.margin,
        logo_width=args.logo_width,
        url_size=args.url_size,
        url_weight=args.url_weight,
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Process founder-approved editorial artwork into publication assets.")
    parser.add_argument("--source", type=Path, required=True, help="Founder-approved master artwork")
    parser.add_argument("--hero-output", type=Path)
    parser.add_argument("--og-en-output", type=Path, required=True)
    parser.add_argument("--og-pt-output", type=Path, required=True)
    parser.add_argument("--headline-en", required=True)
    parser.add_argument("--headline-pt", required=True)
    parser.add_argument("--lines-en", help="Optional English headline lines separated by |")
    parser.add_argument("--lines-pt", help="Optional Portuguese headline lines separated by |")
    parser.add_argument("--hero-focus-x", type=float, default=0.5)
    parser.add_argument("--hero-focus-y", type=float, default=0.5)
    parser.add_argument("--og-focus-x", type=float, default=0.5)
    parser.add_argument("--og-focus-y", type=float, default=0.0)
    parser.add_argument(
        "--logo",
        choices=("auto", "white-lettering", "dark-lettering", "white-lettering-solid", "dark-lettering-solid"),
        default="auto",
    )
    parser.add_argument("--highlight", choices=("auto", "mint", "forest"), default="auto")
    parser.add_argument("--headline-max-width", type=int)
    parser.add_argument("--font-family", choices=("roboto",), default="roboto")
    parser.add_argument("--font-weight", choices=("regular", "medium"), default="medium")
    parser.add_argument("--font-size", type=int)
    parser.add_argument("--font-size-max", type=int, default=58)
    parser.add_argument("--font-size-min", type=int, default=54)
    parser.add_argument("--line-height", type=float, default=1.12)
    parser.add_argument("--letter-spacing", type=float, default=0.0)
    parser.add_argument("--highlight-pad-x", type=int, default=12)
    parser.add_argument("--highlight-pad-y", type=int, default=4)
    parser.add_argument("--highlight-gap", type=int, default=6)
    parser.add_argument("--highlight-radius", type=int, default=1)
    parser.add_argument("--margin", type=int, default=64)
    parser.add_argument("--logo-width", type=int, default=210)
    parser.add_argument("--url-size", type=int, default=22)
    parser.add_argument("--url-weight", choices=("regular", "medium"), default="medium")
    parser.add_argument("--og-only", action="store_true", help="Skip hero generation so the shared hero stays unchanged.")
    parser.add_argument("--brand", choices=("auto", "dark", "light"), help=argparse.SUPPRESS)
    args = parser.parse_args()

    if args.brand and args.logo == "auto":
        args.logo = "dark-lettering" if args.brand == "dark" else "white-lettering" if args.brand == "light" else "auto"

    config = build_config(args)
    if not args.og_only:
        if not args.hero_output:
            raise SystemExit("--hero-output is required unless --og-only is set.")
        compose_hero(args.source, args.hero_output, args.hero_focus_x, args.hero_focus_y)

    probe = ImageDraw.Draw(Image.new("RGB", OG_SIZE))
    _, _, size_en = fit_headline(probe, args.headline_en, parse_lines(args.lines_en), config)
    _, _, size_pt = fit_headline(probe, args.headline_pt, parse_lines(args.lines_pt), config)
    shared_size = min(size_en, size_pt)

    compose_og(
        args.source,
        args.og_en_output,
        args.headline_en,
        parse_lines(args.lines_en),
        args.og_focus_x,
        args.og_focus_y,
        config,
        shared_size,
    )
    compose_og(
        args.source,
        args.og_pt_output,
        args.headline_pt,
        parse_lines(args.lines_pt),
        args.og_focus_x,
        args.og_focus_y,
        config,
        shared_size,
    )


if __name__ == "__main__":
    main()

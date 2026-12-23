#!/usr/bin/env python3
"""Create Coompass editorial publication assets from founder-approved artwork.

The source image is treated as immutable. This script only crops, resizes,
compresses and applies official branding. It does not recolour or regenerate artwork.
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
LOGO_DARK = ROOT / "public/lovable-uploads/ed0df35e-439d-4191-8e03-881490d2a245.png"
LOGO_LIGHT = ROOT / "public/lovable-uploads/4be2e00f-693c-4dd3-be7d-8a3ddce5c065.png"
FONT_PATH = "/System/Library/Fonts/Supplemental/Avenir Next.ttc"
FOREST = (16, 36, 31, 255)
OFFWHITE = (247, 248, 246, 255)
HERO_MAX = (1800, 1200)
HERO_RATIO = 3 / 2
OG_SIZE = (1200, 630)
OG_RATIO = 1200 / 630


def load_font(size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT_PATH, size=size, index=index)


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


def wrap_headline(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = word if not current else f"{current} {word}"
        if draw.textlength(candidate, font=font) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def lift_text_region(image: Image.Image) -> Image.Image:
    """Gently brighten the upper-left branding area without adding a banner."""
    base = image.convert("RGBA")
    lifted = ImageEnhance.Brightness(base.convert("RGB")).enhance(1.12).convert("RGBA")
    mask = Image.new("L", base.size, 0)
    draw = ImageDraw.Draw(mask)
    draw.rectangle((0, 0, 560, 340), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(48))
    return Image.composite(lifted, base, mask)


def region_luminance(image: Image.Image, box: tuple[int, int, int, int]) -> float:
    sample = image.crop(box).convert("L")
    pixels = list(sample.getdata())
    return sum(pixels) / max(1, len(pixels))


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
    brand: str = "auto",
    contrast: str = "none",
) -> None:
    artwork = crop_to_ratio(Image.open(source), OG_RATIO, focus_x, focus_y)
    canvas = artwork.resize(OG_SIZE, Image.Resampling.LANCZOS).convert("RGBA")
    if contrast == "lift":
        canvas = lift_text_region(canvas)

    logo_box = (72, 52, 300, 150)
    if brand == "light":
        use_light_logo = True
    elif brand == "dark":
        use_light_logo = False
    else:
        use_light_logo = region_luminance(canvas, logo_box) < 95
    logo = Image.open(LOGO_LIGHT if use_light_logo else LOGO_DARK).convert("RGBA")
    logo_width = 196
    logo_height = round(logo.height * (logo_width / logo.width))
    logo = logo.resize((logo_width, logo_height), Image.Resampling.LANCZOS)

    margin_x = 64
    margin_y = 48
    canvas.alpha_composite(logo, (margin_x, margin_y))

    draw = ImageDraw.Draw(canvas)
    max_text_width = 430
    font_size = 40
    font = load_font(font_size)
    headline_lines = lines or wrap_headline(draw, headline, font, max_text_width)
    while font_size > 30:
        font = load_font(font_size)
        headline_lines = lines or wrap_headline(draw, headline, font, max_text_width)
        widest = max(draw.textlength(line, font=font) for line in headline_lines)
        if widest <= max_text_width and len(headline_lines) <= 6:
            break
        font_size -= 2

    text_fill = OFFWHITE if use_light_logo else FOREST
    line_height = round(font_size * 1.18)
    text_top = margin_y + logo_height + 28
    for index, line in enumerate(headline_lines):
        draw.text((margin_x, text_top + index * line_height), line, font=font, fill=text_fill)

    url_font = load_font(20)
    url = "coompass.org"
    url_width = draw.textlength(url, font=url_font)
    url_box = (1200 - 64 - int(url_width) - 8, 630 - 78, 1200 - 56, 630 - 40)
    url_fill = OFFWHITE if region_luminance(canvas, url_box) < 140 else FOREST
    draw.text((1200 - 64 - url_width, 630 - 48 - 20), url, font=url_font, fill=url_fill)

    save_jpeg(canvas.convert("RGB"), output)
    print(f"og {output} 1200x630 {output.stat().st_size} bytes")


def main() -> None:
    parser = argparse.ArgumentParser(description="Process founder-approved editorial artwork into publication assets.")
    parser.add_argument("--source", type=Path, required=True, help="Founder-approved master artwork")
    parser.add_argument("--hero-output", type=Path, required=True)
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
    parser.add_argument("--brand", choices=("auto", "dark", "light"), default="auto")
    parser.add_argument("--contrast", choices=("none", "lift"), default="none")
    args = parser.parse_args()

    compose_hero(args.source, args.hero_output, args.hero_focus_x, args.hero_focus_y)
    compose_og(
        args.source,
        args.og_en_output,
        args.headline_en,
        args.lines_en.split("|") if args.lines_en else None,
        args.og_focus_x,
        args.og_focus_y,
        args.brand,
        args.contrast,
    )
    compose_og(
        args.source,
        args.og_pt_output,
        args.headline_pt,
        args.lines_pt.split("|") if args.lines_pt else None,
        args.og_focus_x,
        args.og_focus_y,
        args.brand,
        args.contrast,
    )


if __name__ == "__main__":
    main()

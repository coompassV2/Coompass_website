#!/usr/bin/env python3
"""Compose Coompass editorial publication assets from generated artwork.

Layer A is the photographic + illustrated artwork.
Layer B applies the official logo, exact localized headline and coompass.org.
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
LOGO_DARK = ROOT / "public/lovable-uploads/ed0df35e-439d-4191-8e03-881490d2a245.png"
FONT_HEADLINE = "/System/Library/Fonts/Supplemental/Avenir Next.ttc"
FONT_URL = "/System/Library/Fonts/Supplemental/Avenir Next.ttc"
FOREST = (16, 36, 31, 255)
OFFWHITE = (247, 248, 246, 255)
MINT = (147, 234, 193)


def reinforce_mint(image: Image.Image, strength: float = 0.5) -> Image.Image:
    rgb = image.convert("RGB")
    pixels = rgb.load()
    width, height = rgb.size
    for y in range(height):
        for x in range(width):
            red, green, blue = pixels[x, y]
            if (
                green > red + 8
                and green > blue + 4
                and green > 110
                and red > 70
                and blue > 70
                and abs(red - blue) < 45
            ):
                pixels[x, y] = (
                    int(red + (MINT[0] - red) * strength),
                    int(green + (MINT[1] - green) * strength),
                    int(blue + (MINT[2] - blue) * strength),
                )
    return rgb


def cover_crop(image: Image.Image, width: int, height: int, focus=(0.5, 0.48)) -> Image.Image:
    source = image.convert("RGB")
    scale = max(width / source.width, height / source.height)
    resized = source.resize(
        (round(source.width * scale), round(source.height * scale)),
        Image.Resampling.LANCZOS,
    )
    left = round((resized.width - width) * focus[0])
    top = round((resized.height - height) * focus[1])
    left = max(0, min(left, resized.width - width))
    top = max(0, min(top, resized.height - height))
    return resized.crop((left, top, left + width, top + height))


def load_font(path: str, size: int, index: int = 0) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size=size, index=index)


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


def compose_hero(source: Path, output: Path) -> None:
    artwork = reinforce_mint(Image.open(source))
    hero = cover_crop(artwork, 1800, 1200, focus=(0.5, 0.46))
    output.parent.mkdir(parents=True, exist_ok=True)
    quality = 82
    while quality >= 62:
        hero.save(output, "WEBP", quality=quality, method=6)
        if output.stat().st_size <= 280_000 or quality == 62:
            break
        quality -= 4


def compose_og(source: Path, output: Path, headline: str, lines: list[str] | None = None) -> None:
    artwork = reinforce_mint(Image.open(source))
    canvas = cover_crop(artwork, 1200, 630, focus=(0.42, 0.5)).convert("RGBA")

    logo = Image.open(LOGO_DARK).convert("RGBA")
    logo_width = 196
    logo_height = round(logo.height * (logo_width / logo.width))
    logo = logo.resize((logo_width, logo_height), Image.Resampling.LANCZOS)

    margin_x = 64
    margin_y = 48
    canvas.alpha_composite(logo, (margin_x, margin_y))

    draw = ImageDraw.Draw(canvas)
    max_text_width = 390
    font_size = 40
    font = load_font(FONT_HEADLINE, font_size, index=0)
    headline_lines = lines or wrap_headline(draw, headline, font, max_text_width)
    while font_size > 30:
        font = load_font(FONT_HEADLINE, font_size, index=0)
        headline_lines = lines or wrap_headline(draw, headline, font, max_text_width)
        widest = max(draw.textlength(line, font=font) for line in headline_lines)
        if widest <= max_text_width and len(headline_lines) <= 6:
            break
        font_size -= 2

    line_height = round(font_size * 1.18)
    text_top = margin_y + logo_height + 28
    for index, line in enumerate(headline_lines):
        draw.text((margin_x, text_top + index * line_height), line, font=font, fill=FOREST)

    url_font = load_font(FONT_URL, 20, index=0)
    url = "coompass.org"
    url_width = draw.textlength(url, font=url_font)
    draw.text((1200 - 64 - url_width, 630 - 48 - 20), url, font=url_font, fill=OFFWHITE)

    output.parent.mkdir(parents=True, exist_ok=True)
    rgb = canvas.convert("RGB")
    quality = 86
    while quality >= 70:
        rgb.save(output, "JPEG", quality=quality, optimize=True, progressive=True)
        if output.stat().st_size <= 320_000 or quality == 70:
            break
        quality -= 4


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--hero-source", type=Path)
    parser.add_argument("--og-source", type=Path)
    parser.add_argument("--hero-output", type=Path)
    parser.add_argument("--og-en-output", type=Path)
    parser.add_argument("--og-pt-output", type=Path)
    parser.add_argument("--headline-en")
    parser.add_argument("--headline-pt")
    parser.add_argument("--lines-en", help="Optional headline lines separated by |")
    parser.add_argument("--lines-pt", help="Optional headline lines separated by |")
    args = parser.parse_args()

    if args.hero_source and args.hero_output:
        compose_hero(args.hero_source, args.hero_output)
        print(f"hero {args.hero_output} {args.hero_output.stat().st_size} bytes")
    if args.og_source and args.og_en_output and args.headline_en:
        compose_og(
            args.og_source,
            args.og_en_output,
            args.headline_en,
            args.lines_en.split("|") if args.lines_en else None,
        )
        print(f"og-en {args.og_en_output} {args.og_en_output.stat().st_size} bytes")
    if args.og_source and args.og_pt_output and args.headline_pt:
        compose_og(
            args.og_source,
            args.og_pt_output,
            args.headline_pt,
            args.lines_pt.split("|") if args.lines_pt else None,
        )
        print(f"og-pt {args.og_pt_output} {args.og_pt_output.stat().st_size} bytes")


if __name__ == "__main__":
    main()

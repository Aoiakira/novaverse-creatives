
from pathlib import Path
from PIL import Image

IMAGE_DIR = Path("public/images/work")

IMAGE_WIDTHS = {
    "bsnl.webp": [480, 768, 1100, 1536],
    "therasim.webp": [480, 768, 1100, 1536, 1920],
    "luminance.webp": [480, 768, 1100, 1536, 1920],
    "sound-mixer.webp": [480, 768, 1100, 1536, 1920],
}

for filename, widths in IMAGE_WIDTHS.items():
    source = IMAGE_DIR / filename

    if not source.exists():
        print(f"SKIPPED: {source} not found")
        continue

    with Image.open(source) as original:
        original = original.convert("RGB")
        original_width, original_height = original.size

        for width in widths:
            if width >= original_width:
                continue

            height = round(original_height * width / original_width)

            resized = original.resize(
                (width, height),
                Image.Resampling.LANCZOS
            )

            output = IMAGE_DIR / f"{source.stem}-{width}.webp"

            resized.save(
                output,
                "WEBP",
                quality=82,
                method=6
            )

            size_kb = output.stat().st_size / 1024

            print(
                f"CREATED: {output.name} | "
                f"{width} x {height} | {size_kb:.1f} KB"
            )

print("\nResponsive image generation complete.")

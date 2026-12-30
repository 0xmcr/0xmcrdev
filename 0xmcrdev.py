"""
Export the @0xmcrdev 3D Owl-Falcon brand assets (Avatar + Full-Body Mascot)
into crisp 4K, web-ready, and Favicon ICO formats with zero metadata.

Usage:
  python3 0xmcrdev.py
  python3 0xmcrdev.py path/to/custom_image.png
"""

from pathlib import Path
import sys
import cv2
import numpy as np
from PIL import Image

BASE_DIR = Path(__file__).resolve().parent
AVATAR_MASTER = BASE_DIR / "assets" / "0xmcrdev_avatar_master.png"
FULLBODY_MASTER = BASE_DIR / "assets" / "0xmcrdev_fullbody_master.png"
EXPORTS_DIR = BASE_DIR / "exports"


def upscale_to_4k_crisp(img_bgr: np.ndarray, max_dim: int = 4096) -> np.ndarray:
    """
    Progressive 2x Lanczos upscaling preserving aspect ratio, with LAB
    luminance-only micro-sharpening so feathers & armor seams stay crisp at 4K.
    """
    current = img_bgr.copy()
    while max(current.shape[0], current.shape[1]) < max_dim:
        h, w = current.shape[:2]
        scale = min(2.0, max_dim / max(h, w))
        next_w = round(w * scale)
        next_h = round(h * scale)
        current = cv2.resize(current, (next_w, next_h), interpolation=cv2.INTER_LANCZOS4)

        lab = cv2.cvtColor(current, cv2.COLOR_BGR2LAB)
        l_ch, a_ch, b_ch = cv2.split(lab)
        blurred = cv2.GaussianBlur(l_ch, (0, 0), sigmaX=1.2)
        sharpened_l = cv2.addWeighted(l_ch, 1.35, blurred, -0.35, 0)
        current = cv2.cvtColor(cv2.merge([sharpened_l, a_ch, b_ch]), cv2.COLOR_LAB2BGR)

    return cv2.detailEnhance(current, sigma_s=4, sigma_r=0.08)


def save_clean_png(pil_img: Image.Image, path: Path) -> None:
    clean = Image.new(pil_img.mode, pil_img.size)
    clean.paste(pil_img)
    clean.save(path, format="PNG", optimize=True)


def save_clean_jpg(pil_img: Image.Image, path: Path, quality: int = 95) -> None:
    rgb = pil_img.convert("RGB")
    clean = Image.new("RGB", rgb.size)
    clean.paste(rgb)
    clean.save(path, format="JPEG", quality=quality, subsampling=0)


def save_clean_webp(pil_img: Image.Image, path: Path, quality: int = 95) -> None:
    clean = Image.new(pil_img.mode, pil_img.size)
    clean.paste(pil_img)
    clean.save(path, format="WEBP", quality=quality, method=6)


def export_image_set(src_path: Path, out_dir: Path, stem: str, web_width: int, include_ico: bool = False) -> None:
    """Export clean, metadata-free 4K (4096px max side) and web-sized formats."""
    out_dir.mkdir(parents=True, exist_ok=True)

    bgr = cv2.imread(str(src_path), cv2.IMREAD_COLOR)
    if bgr is None:
        raise ValueError(f"Could not read image: {src_path}")

    bgr_4k = upscale_to_4k_crisp(bgr, max_dim=4096)
    pil_4k = Image.fromarray(cv2.cvtColor(bgr_4k, cv2.COLOR_BGR2RGB), mode="RGB")

    # 1. 4K exports
    save_clean_png(pil_4k, out_dir / f"{stem}_4k.png")
    save_clean_webp(pil_4k, out_dir / f"{stem}_4k.webp")

    # 2. Web-sized exports (preserving exact aspect ratio)
    w4, h4 = pil_4k.size
    web_h = round(h4 * (web_width / w4))
    pil_web = pil_4k.resize((web_width, web_h), Image.Resampling.LANCZOS)
    dim_tag = f"{web_width}x{web_h}"
    save_clean_png(pil_web, out_dir / f"{stem}_{dim_tag}.png")
    save_clean_jpg(pil_web, out_dir / f"{stem}_{dim_tag}.jpg")

    # 3. Multi-size Favicon ICO (for square avatar)
    if include_ico:
        pil_256 = pil_4k.resize((256, 256), Image.Resampling.LANCZOS).convert("RGBA")
        clean_ico = Image.new("RGBA", (256, 256))
        clean_ico.paste(pil_256)
        clean_ico.save(
            out_dir / "0xmcrdev_favicon.ico",
            format="ICO",
            sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
        )


if __name__ == "__main__":
    if len(sys.argv) > 1:
        custom = Path(sys.argv[1]).expanduser().resolve()
        if not custom.exists():
            raise FileNotFoundError(f"Source image not found: {custom}")
        export_image_set(custom, EXPORTS_DIR, stem=custom.stem, web_width=1000, include_ico=False)
        print(f"Exported 4K & web formats from {custom.name} -> {EXPORTS_DIR}")
    else:
        if AVATAR_MASTER.exists():
            export_image_set(AVATAR_MASTER, EXPORTS_DIR, stem="0xmcrdev_avatar", web_width=1000, include_ico=True)
        if FULLBODY_MASTER.exists():
            export_image_set(FULLBODY_MASTER, EXPORTS_DIR, stem="0xmcrdev_fullbody", web_width=1200, include_ico=False)
        print(f"Exported Avatar + Full-Body 4K brand formats -> {EXPORTS_DIR}")

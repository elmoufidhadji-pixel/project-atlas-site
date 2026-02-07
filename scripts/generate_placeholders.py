from __future__ import annotations

import math
import pathlib
import struct
import zlib


def _chunk(chunk_type: bytes, data: bytes) -> bytes:
    crc = zlib.crc32(chunk_type + data) & 0xFFFFFFFF
    return struct.pack("!I", len(data)) + chunk_type + data + struct.pack("!I", crc)


def write_png_rgba(path: pathlib.Path, width: int, height: int, pixels: bytearray) -> None:
    if len(pixels) != width * height * 4:
        raise ValueError("pixels length mismatch")

    raw = bytearray()
    row_stride = width * 4
    for y in range(height):
        raw.append(0)  # filter type 0
        row = pixels[y * row_stride : (y + 1) * row_stride]
        raw.extend(row)

    ihdr = struct.pack("!IIBBBBB", width, height, 8, 6, 0, 0, 0)  # 8-bit RGBA
    compressed = zlib.compress(bytes(raw), level=9)

    png = bytearray()
    png.extend(b"\x89PNG\r\n\x1a\n")
    png.extend(_chunk(b"IHDR", ihdr))
    png.extend(_chunk(b"IDAT", compressed))
    png.extend(_chunk(b"IEND", b""))

    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(bytes(png))


def _clamp8(v: float) -> int:
    return max(0, min(255, int(v)))


def _lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def _blend_over(dst: tuple[int, int, int], src: tuple[int, int, int, int]) -> tuple[int, int, int]:
    dr, dg, db = dst
    sr, sg, sb, sa = src
    inv = 255 - sa
    r = (sr * sa + dr * inv) / 255.0
    g = (sg * sa + dg * inv) / 255.0
    b = (sb * sa + db * inv) / 255.0
    return (_clamp8(r), _clamp8(g), _clamp8(b))


def _set_px(pixels: bytearray, width: int, x: int, y: int, rgb: tuple[int, int, int]) -> None:
    i = (y * width + x) * 4
    pixels[i] = rgb[0]
    pixels[i + 1] = rgb[1]
    pixels[i + 2] = rgb[2]
    pixels[i + 3] = 255


def fill_gradient(
    pixels: bytearray,
    width: int,
    height: int,
    top: tuple[int, int, int],
    bottom: tuple[int, int, int],
) -> None:
    for y in range(height):
        t = y / max(1, height - 1)
        r = _clamp8(_lerp(top[0], bottom[0], t))
        g = _clamp8(_lerp(top[1], bottom[1], t))
        b = _clamp8(_lerp(top[2], bottom[2], t))
        for x in range(width):
            _set_px(pixels, width, x, y, (r, g, b))


def draw_circle(
    pixels: bytearray,
    width: int,
    height: int,
    cx: float,
    cy: float,
    radius: float,
    color: tuple[int, int, int, int],
) -> None:
    x0 = max(0, int(cx - radius - 1))
    x1 = min(width - 1, int(cx + radius + 1))
    y0 = max(0, int(cy - radius - 1))
    y1 = min(height - 1, int(cy + radius + 1))
    rr = radius * radius
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            dx = x + 0.5 - cx
            dy = y + 0.5 - cy
            if dx * dx + dy * dy <= rr:
                i = (y * width + x) * 4
                dst = (pixels[i], pixels[i + 1], pixels[i + 2])
                out = _blend_over(dst, color)
                pixels[i] = out[0]
                pixels[i + 1] = out[1]
                pixels[i + 2] = out[2]


def draw_rounded_rect(
    pixels: bytearray,
    width: int,
    height: int,
    x0: int,
    y0: int,
    x1: int,
    y1: int,
    r: int,
    color: tuple[int, int, int, int],
) -> None:
    x0, y0 = max(0, x0), max(0, y0)
    x1, y1 = min(width - 1, x1), min(height - 1, y1)
    r = max(0, min(r, (x1 - x0) // 2, (y1 - y0) // 2))

    # body
    for y in range(y0 + r, y1 - r + 1):
        for x in range(x0, x1 + 1):
            i = (y * width + x) * 4
            dst = (pixels[i], pixels[i + 1], pixels[i + 2])
            out = _blend_over(dst, color)
            pixels[i] = out[0]
            pixels[i + 1] = out[1]
            pixels[i + 2] = out[2]

    for y in range(y0, y0 + r):
        for x in range(x0 + r, x1 - r + 1):
            i = (y * width + x) * 4
            dst = (pixels[i], pixels[i + 1], pixels[i + 2])
            out = _blend_over(dst, color)
            pixels[i] = out[0]
            pixels[i + 1] = out[1]
            pixels[i + 2] = out[2]

    for y in range(y1 - r + 1, y1 + 1):
        for x in range(x0 + r, x1 - r + 1):
            i = (y * width + x) * 4
            dst = (pixels[i], pixels[i + 1], pixels[i + 2])
            out = _blend_over(dst, color)
            pixels[i] = out[0]
            pixels[i + 1] = out[1]
            pixels[i + 2] = out[2]

    # corners
    draw_circle(pixels, width, height, x0 + r, y0 + r, r, color)
    draw_circle(pixels, width, height, x1 - r, y0 + r, r, color)
    draw_circle(pixels, width, height, x0 + r, y1 - r, r, color)
    draw_circle(pixels, width, height, x1 - r, y1 - r, r, color)


def draw_soft_glow(
    pixels: bytearray,
    width: int,
    height: int,
    cx: float,
    cy: float,
    radius: float,
    rgb: tuple[int, int, int],
    intensity: float,
) -> None:
    x0 = max(0, int(cx - radius - 1))
    x1 = min(width - 1, int(cx + radius + 1))
    y0 = max(0, int(cy - radius - 1))
    y1 = min(height - 1, int(cy + radius + 1))
    rr = radius * radius
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            dx = x + 0.5 - cx
            dy = y + 0.5 - cy
            d = dx * dx + dy * dy
            if d > rr:
                continue
            t = 1.0 - (d / rr)
            a = int(255 * (t**2) * intensity)
            if a <= 0:
                continue
            i = (y * width + x) * 4
            dst = (pixels[i], pixels[i + 1], pixels[i + 2])
            out = _blend_over(dst, (rgb[0], rgb[1], rgb[2], a))
            pixels[i] = out[0]
            pixels[i + 1] = out[1]
            pixels[i + 2] = out[2]


def make_product_placeholder(width: int, height: int, accent: tuple[int, int, int]) -> bytearray:
    pixels = bytearray(width * height * 4)
    fill_gradient(pixels, width, height, (10, 12, 20), (14, 18, 32))

    draw_soft_glow(pixels, width, height, width * 0.22, height * 0.22, width * 0.55, accent, 0.55)
    draw_soft_glow(pixels, width, height, width * 0.78, height * 0.30, width * 0.45, (30, 220, 190), 0.30)

    # abstract device body
    body_w = int(width * 0.58)
    body_h = int(height * 0.52)
    x0 = (width - body_w) // 2
    y0 = (height - body_h) // 2 + int(height * 0.04)
    x1 = x0 + body_w
    y1 = y0 + body_h
    draw_rounded_rect(pixels, width, height, x0, y0, x1, y1, r=int(min(body_w, body_h) * 0.12), color=(22, 26, 40, 220))
    draw_rounded_rect(
        pixels,
        width,
        height,
        x0 + int(body_w * 0.08),
        y0 + int(body_h * 0.10),
        x1 - int(body_w * 0.08),
        y1 - int(body_h * 0.10),
        r=int(min(body_w, body_h) * 0.10),
        color=(255, 255, 255, 18),
    )

    # accents
    draw_circle(pixels, width, height, x0 + body_w * 0.28, y0 + body_h * 0.26, body_w * 0.07, (*accent, 160))
    draw_circle(pixels, width, height, x0 + body_w * 0.72, y0 + body_h * 0.62, body_w * 0.09, (255, 255, 255, 35))

    # subtle diagonal lines
    for y in range(height):
        for x in range(width):
            if ((x + y) % 57) == 0:
                i = (y * width + x) * 4
                dst = (pixels[i], pixels[i + 1], pixels[i + 2])
                out = _blend_over(dst, (255, 255, 255, 26))
                pixels[i] = out[0]
                pixels[i + 1] = out[1]
                pixels[i + 2] = out[2]

    return pixels


def make_og_placeholder(width: int, height: int) -> bytearray:
    pixels = bytearray(width * height * 4)
    fill_gradient(pixels, width, height, (8, 10, 18), (10, 14, 26))

    draw_soft_glow(pixels, width, height, width * 0.25, height * 0.40, width * 0.55, (120, 92, 255), 0.60)
    draw_soft_glow(pixels, width, height, width * 0.72, height * 0.35, width * 0.50, (34, 211, 238), 0.35)
    draw_soft_glow(pixels, width, height, width * 0.55, height * 0.75, width * 0.45, (16, 185, 129), 0.22)

    # "plate" shape
    w = int(width * 0.72)
    h = int(height * 0.52)
    x0 = (width - w) // 2
    y0 = (height - h) // 2
    draw_rounded_rect(pixels, width, height, x0, y0, x0 + w, y0 + h, r=int(min(w, h) * 0.10), color=(255, 255, 255, 14))
    draw_rounded_rect(pixels, width, height, x0 + 10, y0 + 10, x0 + w - 10, y0 + h - 10, r=int(min(w, h) * 0.10), color=(0, 0, 0, 26))

    # motif circles
    for i in range(6):
        t = i / 5
        cx = _lerp(width * 0.24, width * 0.76, t)
        cy = height * (0.36 + 0.06 * math.sin(i * 1.2))
        draw_circle(pixels, width, height, cx, cy, radius=height * 0.05, color=(255, 255, 255, 20))

    return pixels


def main() -> None:
    root = pathlib.Path(__file__).resolve().parents[1]

    product_specs = [
        ("atlas-classic.png", (124, 92, 255)),
        ("atlas-pro.png", (34, 211, 238)),
        ("atlas-mini.png", (16, 185, 129)),
        ("atlas-bike.png", (251, 191, 36)),
        ("atlas-biotracker.png", (244, 114, 182)),
    ]

    for filename, accent in product_specs:
        pixels = make_product_placeholder(1200, 900, accent)
        write_png_rgba(root / "public" / "images" / "products" / filename, 1200, 900, pixels)

    og = make_og_placeholder(1200, 630)
    write_png_rgba(root / "public" / "og.png", 1200, 630, og)

    print("Generated placeholders.")


if __name__ == "__main__":
    main()


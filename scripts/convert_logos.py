from PIL import Image
from pathlib import Path
from collections import deque

assets = Path(__file__).resolve().parents[1] / "src" / "assets"


def is_bg(r: int, g: int, b: int, a: int, threshold: int = 32) -> bool:
    if a < 8:
        return True
    if r <= threshold and g <= threshold and b <= threshold:
        return True
    mx, mn = max(r, g, b), min(r, g, b)
    # flat near-black / charcoal plate
    return mx <= threshold + 20 and (mx - mn) <= 10


def flood_clear_bg(img: Image.Image, threshold: int = 32) -> Image.Image:
    img = img.convert("RGBA")
    w, h = img.size
    pix = img.load()
    visited = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()

    seeds = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]
    # also seed along edges every N px for imperfect corner colors
    for x in range(0, w, max(1, w // 40)):
        seeds.append((x, 0))
        seeds.append((x, h - 1))
    for y in range(0, h, max(1, h // 40)):
        seeds.append((0, y))
        seeds.append((w - 1, y))

    for sx, sy in seeds:
        r, g, b, a = pix[sx, sy]
        if is_bg(r, g, b, a, threshold):
            q.append((sx, sy))
            visited[sy][sx] = True

    while q:
        x, y = q.popleft()
        r, g, b, a = pix[x, y]
        if is_bg(r, g, b, a, threshold):
            pix[x, y] = (0, 0, 0, 0)
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < w and 0 <= ny < h and not visited[ny][nx]:
                    nr, ng, nb, na = pix[nx, ny]
                    if is_bg(nr, ng, nb, na, threshold):
                        visited[ny][nx] = True
                        q.append((nx, ny))
                    else:
                        visited[ny][nx] = True

    # kill remaining flat near-black islands that aren't logo chroma
    for y in range(h):
        for x in range(w):
            r, g, b, a = pix[x, y]
            if a and r <= 18 and g <= 18 and b <= 18 and max(r, g, b) - min(r, g, b) <= 6:
                pix[x, y] = (0, 0, 0, 0)

    return img


def main() -> None:
    pairs = [
        ("Icon_Logo.png", "Icon_Logo.webp"),
        ("Full_Logo.png", "Full_Logo.webp"),
    ]

    for src_name, dst_name in pairs:
        src = assets / src_name
        dst = assets / dst_name
        img = Image.open(src)
        print(f"{src_name}: mode={img.mode} size={img.size}")
        out = flood_clear_bg(img)
        bbox = out.getbbox()
        if bbox:
            out = out.crop(bbox)
        out.save(dst, "WEBP", quality=92, method=6)
        print(f"  -> {dst_name} size={out.size} bytes={dst.stat().st_size}")

    print("done")


if __name__ == "__main__":
    main()

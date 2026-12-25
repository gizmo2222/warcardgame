"""Draw the link preview picture (B32): a 1200x630 PNG in the game's own look, no caption text.

Green felt table with the wooden rail, a King of hearts and a 9 of spades face up, the King glowing as the
winner. Colours, card shape and the rank and suit placement follow the page's CSS (B21). Needs Pillow and
the Windows fonts Arial Bold and Segoe UI Symbol (or pass --font and --suit-font).

  python tools/make-share-picture.py --out share.png
  python tools/make-share-picture.py --out share.png --dry-run   # draws, writes nothing
"""
import argparse
import io
import math
import sys

from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
S = 2  # supersampling factor: draw at 2x, scale down for smooth edges


def hexrgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def felt(size):
    """The table's radial gradient: #2a7346 at the centre, #1e5c36 at 60%, #154a2a at the edge."""
    stops = [(0.0, hexrgb('#2a7346')), (0.6, hexrgb('#1e5c36')), (1.0, hexrgb('#154a2a'))]

    def at(t):
        for (t0, c0), (t1, c1) in zip(stops, stops[1:]):
            if t <= t1:
                f = (t - t0) / (t1 - t0)
                return tuple(round(a + (b - a) * f) for a, b in zip(c0, c1))
        return stops[-1][1]

    lut = [at(min(v / 181.0, 1.0)) for v in range(256)]  # radial_gradient reaches 181 at the edge midpoints
    g = Image.radial_gradient('L').resize(size, Image.BICUBIC)
    return Image.merge('RGB', [g.point([c[i] for c in lut]) for i in range(3)])


def card(rank, suit, red, cw, ch, font_path, suit_font_path):
    """One face-up card as in the page: white, 1px #ccc border, rank top left, one large suit bottom right."""
    r = round(ch * 8 / 112)  # the page's 8px radius on a 112px card
    img = Image.new('RGBA', (cw, ch), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, cw - 1, ch - 1], r, fill='#ffffff', outline='#cccccc', width=max(1, S))
    colour = '#c0392b' if red else '#1a1a2e'
    rank_font = ImageFont.truetype(font_path, round(ch * 0.28))
    small_suit = ImageFont.truetype(suit_font_path, round(ch * 0.16))
    big_suit = ImageFont.truetype(suit_font_path, round(ch * 0.40))
    pad = round(ch * 0.05)
    # Rank, with the small suit centred under it
    rb = d.textbbox((0, 0), rank, font=rank_font)
    rw = rb[2] - rb[0]
    d.text((pad - rb[0], pad - rb[1]), rank, font=rank_font, fill=colour)
    sb = d.textbbox((0, 0), suit, font=small_suit)
    sx = pad + (rw - (sb[2] - sb[0])) / 2 - sb[0]
    d.text((sx, pad + (rb[3] - rb[1]) + round(ch * 0.03) - sb[1]), suit, font=small_suit, fill=colour)
    bb = d.textbbox((0, 0), suit, font=big_suit)
    d.text((cw - pad - bb[2], ch - pad - bb[3]), suit, font=big_suit, fill=colour)
    return img


def place(base, sprite, cx, cy, angle, glow=None):
    """Rotate a card, drop its shadow (and a gold glow for the winner), paste it centred on (cx, cy)."""
    rot = sprite.rotate(angle, resample=Image.BICUBIC, expand=True)
    alpha = rot.split()[3]
    x, y = round(cx - rot.width / 2), round(cy - rot.height / 2)
    layers = [((4 * S, 10 * S), (0, 0, 0), 0.45, 14 * S)]
    if glow:
        layers.append(((0, 0), hexrgb(glow), 0.95, 22 * S))
    for (dx, dy), colour, strength, blur in layers:
        pad = blur * 3
        mask = Image.new('L', (rot.width + 2 * pad, rot.height + 2 * pad), 0)
        mask.paste(alpha, (pad, pad))
        if glow and colour == hexrgb(glow):
            mask = mask.filter(ImageFilter.MaxFilter(2 * (6 * S) + 1))  # spread, as box-shadow 6px does
        mask = mask.filter(ImageFilter.GaussianBlur(blur)).point(lambda v: round(v * strength))
        base.paste(Image.new('RGB', mask.size, colour), (x - pad + dx, y - pad + dy), mask)
    base.paste(rot, (x, y), rot)


def draw(font_path, suit_font_path):
    w, h = W * S, H * S
    img = Image.new('RGB', (w, h), '#1a4a2e')
    d = ImageDraw.Draw(img)
    # Felt texture: faint crossing diagonals every 8px, as body::before draws them
    hatch = Image.new('L', (w, h), 0)
    hd = ImageDraw.Draw(hatch)
    for k in range(-h, w + h, 8 * S):
        hd.line([(k, 0), (k + h, h)], fill=255, width=S)
        hd.line([(k, h), (k + h, 0)], fill=255, width=S)
    img.paste((0, 0, 0), (0, 0), hatch.point(lambda v: round(v * 0.03 * 2.5)))

    # The table: three wood rings, the rail, the felt and its gold line
    m = 40 * S
    box = [m, m, w - m, h - m]
    radius = 150 * S
    for inset, colour in ((0, '#9a6228'), (4 * S, '#5a3210'), (8 * S, '#7a4a1a')):
        b = [box[0] + inset, box[1] + inset, box[2] - inset, box[3] - inset]
        d.rounded_rectangle(b, radius - inset, fill=colour)
    rail = 8 * S + 18 * S
    fb = [box[0] + rail, box[1] + rail, box[2] - rail, box[3] - rail]
    fmask = Image.new('L', (w, h), 0)
    ImageDraw.Draw(fmask).rounded_rectangle(fb, radius - rail, fill=255)
    fsize = (fb[2] - fb[0], fb[3] - fb[1])
    felt_img = Image.new('RGB', (w, h))
    felt_img.paste(felt(fsize), (fb[0], fb[1]))
    img.paste(felt_img, (0, 0), fmask)
    # Inner shadow of the felt (inset 0 0 80px rgba(0,0,0,0.3))
    ring = Image.new('L', (w, h), 255)
    ImageDraw.Draw(ring).rounded_rectangle([fb[0] + 30 * S, fb[1] + 30 * S, fb[2] - 30 * S, fb[3] - 30 * S],
                                           radius - rail - 30 * S, fill=0)
    ring = ring.filter(ImageFilter.GaussianBlur(40 * S))
    shade = Image.composite(ring.point(lambda v: round(v * 0.3)), Image.new('L', (w, h), 0), fmask)
    img.paste((0, 0, 0), (0, 0), shade)
    g = 10 * S
    d.rounded_rectangle([fb[0] + g, fb[1] + g, fb[2] - g, fb[3] - g], radius - rail - g,
                        outline=(0x6f, 0x6e, 0x30), width=2 * S)

    # Two cards face up, the King winning
    ch = 330 * S
    cw = round(ch * 80 / 112)
    king = card('K', '\u2665', True, cw, ch, font_path, suit_font_path)
    nine = card('9', '\u2660', False, cw, ch, font_path, suit_font_path)
    place(img, nine, w / 2 + 150 * S, h / 2 + 8 * S, -5)
    place(img, king, w / 2 - 150 * S, h / 2 - 8 * S, 6, glow='#ffd700')
    return img.resize((W, H), Image.LANCZOS)


def main(argv=None):
    p = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    p.add_argument('--out', required=True, help='PNG file to write')
    p.add_argument('--font', default=r'C:\Windows\Fonts\arialbd.ttf', help='font for the ranks')
    p.add_argument('--suit-font', default=r'C:\Windows\Fonts\seguisym.ttf', help='font for the suits')
    p.add_argument('--dry-run', action='store_true', help='draw and report, write nothing')
    a = p.parse_args(argv)
    img = draw(a.font, a.suit_font)
    buf = io.BytesIO()
    img.save(buf, 'PNG', optimize=True)
    size = buf.tell()
    if size >= 600 * 1024:
        print(f'picture is {size} bytes, over 600 KB', file=sys.stderr)
        return 1
    if a.dry_run:
        print(f'would write {a.out}: {W}x{H} PNG, {size} bytes')
        return 0
    with open(a.out, 'wb') as f:
        f.write(buf.getvalue())
    print(f'wrote {a.out}: {W}x{H} PNG, {size} bytes')
    return 0


if __name__ == '__main__':
    sys.exit(main())

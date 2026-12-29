# usage: python -I -X utf8 scripts/gifdelay.py in.gif out.gif [pattern=4,4,4,4,4,5]
# Rewrites every frame delay (centiseconds) by walking the GIF block structure, so a 24 fps GIF runs at exactly
# 24 fps: five frames at 40 ms, one at 50 ms = 250 ms per 6 frames (the article's fix for 4%-fast GIF loops).
import sys
src, dst = sys.argv[1], sys.argv[2]
pat = [int(x) for x in (sys.argv[3] if len(sys.argv) > 3 else '4,4,4,4,4,5').split(',')]
b = bytearray(open(src, 'rb').read())
assert b[:6] in (b'GIF89a', b'GIF87a')
p = 13
if b[10] & 0x80: p += 3 * (2 << (b[10] & 7))
def skip_sub(p):
    while b[p]: p += b[p] + 1
    return p + 1
n = 0; total = 0
while True:
    t = b[p]
    if t == 0x3B: break
    if t == 0x21:
        if b[p + 1] == 0xF9:
            d = pat[n % len(pat)]; b[p + 4] = d & 255; b[p + 5] = d >> 8; n += 1; total += d
        p = skip_sub(p + 2)
    elif t == 0x2C:
        flags = b[p + 9]; p += 10
        if flags & 0x80: p += 3 * (2 << (flags & 7))
        p = skip_sub(p + 1)
    else: raise SystemExit(f'bad block 0x{t:02x} at {p}')
open(dst, 'wb').write(b)
print(f'{n} frames, total {total / 100:.2f} s, {len(b) / 1048576:.2f} MB')

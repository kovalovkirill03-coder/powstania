from PIL import Image, ImageDraw
import math, os
out = os.path.join(os.path.dirname(__file__), '..', 'web', 'icons')
def icon(S, pad=0):
    im = Image.new('RGBA', (S, S), (32, 26, 20, 255)); d = ImageDraw.Draw(im)
    p = int(S * pad); r = S - 2 * p
    # diagonal split: white/red (PL) top-left, blue/yellow (UA) bottom-right
    def band(c, poly): d.polygon([(p + x * r, p + y * r) for x, y in poly], fill=c)
    band((236, 232, 222), [(0, 0), (1, 0), (0, 1)])
    band((200, 30, 45), [(0, .5), (.5, 0), (1, 0), (0, 1)])
    band((0, 87, 183), [(1, 0), (1, 1), (0, 1)])
    band((255, 213, 0), [(1, .5), (.5, 1), (0, 1), (1, 0)]) if False else None
    band((255, 213, 0), [(1, .5), (1, 1), (.5, 1)])
    # crossed sabres
    w = max(2, int(r * .055))
    for a in (45, 135):
        t = math.radians(a); cx = cy = S / 2; L = r * .36
        x1, y1 = cx - L * math.cos(t), cy + L * math.sin(t); x2, y2 = cx + L * math.cos(t), cy - L * math.sin(t)
        d.line([(x1 + 2, y1 + 2), (x2 + 2, y2 + 2)], fill=(0, 0, 0, 120), width=w)
        d.line([(x1, y1), (x2, y2)], fill=(214, 182, 110), width=w)
        hx, hy = cx - L * .72 * math.cos(t), cy + L * .72 * math.sin(t); g = r * .07
        d.line([(hx - g * math.sin(t), hy - g * math.cos(t)), (hx + g * math.sin(t), hy + g * math.cos(t))], fill=(60, 40, 20), width=w)
    d.rectangle([p, p, p + r - 1, p + r - 1], outline=(214, 182, 110), width=max(2, int(r * .03)))
    return im
for s in (192, 512): icon(s).save(f'{out}/icon-{s}.png')
icon(512, .1).save(f'{out}/maskable-512.png'); icon(180).convert('RGB').save(f'{out}/apple-180.png')
icon(432, .17).save(f'{out}/fg-432.png')
print('ok')

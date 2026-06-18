#!/usr/bin/env python3
"""Render the Streaks "Streak Grid" logo to PNG icons (no external deps).
Anti-aliasing via signed-distance coverage. Outputs to icons/."""
import struct, zlib, math, os

DARK   = (15, 17, 21)     # #0F1115  canvas
BRIGHT = (93, 202, 165)   # #5DCAA5  done teal
MID    = (29, 158, 117)   # #1D9E75
DIM    = (35, 41, 58)     # #23293A  empty cell

# 4x4 fill matrix [row][col] — a teal streak across the calendar grid
FILLS = [
    [DIM,    DIM,    MID,    BRIGHT],
    [DIM,    MID,    BRIGHT, MID   ],
    [MID,    BRIGHT, MID,    DIM   ],
    [BRIGHT, MID,    DIM,    DIM   ],
]

def clamp(v, lo, hi): return lo if v < lo else hi if v > hi else v

def cov_rrect(px, py, x0, y0, w, h, r):
    """Coverage [0,1] of a rounded rect at pixel (px,py); ~1px AA band."""
    cx, cy = x0 + w/2.0, y0 + h/2.0
    hx, hy = w/2.0, h/2.0
    qx = abs(px - cx) - (hx - r)
    qy = abs(py - cy) - (hy - r)
    ax, ay = max(qx, 0.0), max(qy, 0.0)
    d = min(max(qx, qy), 0.0) + math.hypot(ax, ay) - r
    return clamp(0.5 - d, 0.0, 1.0)

def over(dst, src, sa):
    """Straight-alpha 'src over dst'. dst/src = (r,g,b,a) floats 0..255 / 0..1."""
    dr, dg, db, da = dst
    sr, sg, sb = src
    oa = sa + da * (1 - sa)
    if oa <= 0: return (0.0, 0.0, 0.0, 0.0)
    f = lambda s, d: (s * sa + d * da * (1 - sa)) / oa
    return (f(sr, dr), f(sg, dg), f(sb, db), oa)

def render(N, rounded=True, pad=0.155, opaque=False):
    """Render an N×N icon. rounded=True gives a squircle tile with transparent
    corners; opaque=True fills the whole square (for maskable / apple-touch)."""
    grid_w = 1 - 2 * pad
    c = grid_w / 5.08            # cell size (gap = 0.36*cell, 4 cells + 3 gaps)
    step = 1.36 * c
    rcell = 0.20 * c
    bg_r = 0.22                  # tile corner radius (fraction of N)

    buf = bytearray(N * N * 4)
    for j in range(N):
        py = j + 0.5
        v = py / N
        # nearest grid row
        row = int((v - pad) / step) if step else -1
        for i in range(N):
            px = i + 0.5
            u = px / N
            # background
            if opaque:
                acc = (DARK[0]*1.0, DARK[1]*1.0, DARK[2]*1.0, 1.0)
            else:
                bgc = cov_rrect(px, py, 0, 0, N, N, bg_r * N)
                acc = over((0.0, 0.0, 0.0, 0.0), DARK, bgc)
            # nearest grid cell
            col = int((u - pad) / step) if step else -1
            if 0 <= col <= 3 and 0 <= row <= 3:
                x0 = (pad + col * step) * N
                y0 = (pad + row * step) * N
                cc = cov_rrect(px, py, x0, y0, c * N, c * N, rcell * N)
                if cc > 0:
                    acc = over(acc, FILLS[row][col], cc)
            o = (j * N + i) * 4
            buf[o]   = int(acc[0] + 0.5)
            buf[o+1] = int(acc[1] + 0.5)
            buf[o+2] = int(acc[2] + 0.5)
            buf[o+3] = int(acc[3] * 255 + 0.5)
    return buf

def write_png(path, N, rgba, rgb_only=False):
    rows = bytearray()
    for j in range(N):
        rows.append(0)  # filter: none
        base = j * N * 4
        if rgb_only:
            for i in range(N):
                o = base + i * 4
                rows += bytes((rgba[o], rgba[o+1], rgba[o+2]))
        else:
            rows += rgba[base:base + N * 4]
    comp = zlib.compress(bytes(rows), 9)
    def chunk(typ, data):
        c = typ + data
        return struct.pack('>I', len(data)) + c + struct.pack('>I', zlib.crc32(c) & 0xffffffff)
    color_type = 2 if rgb_only else 6
    ihdr = struct.pack('>IIBBBBB', N, N, 8, color_type, 0, 0, 0)
    with open(path, 'wb') as f:
        f.write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', ihdr)
                + chunk(b'IDAT', comp) + chunk(b'IEND', b''))
    print(f"  wrote {path}  ({N}x{N}, {os.path.getsize(path)}b)")

os.makedirs('icons', exist_ok=True)
print("Rendering Streak Grid icons:")
# manifest "any" — squircle tile, transparent corners
write_png('icons/icon-192.png', 192, render(192, rounded=True))
write_png('icons/icon-512.png', 512, render(512, rounded=True))
# manifest "maskable" — full bleed, grid in safe zone, opaque
write_png('icons/icon-maskable-512.png', 512, render(512, opaque=True, pad=0.26), rgb_only=True)
# apple-touch — full bleed opaque (iOS applies its own rounding)
write_png('icons/apple-touch-icon.png', 180, render(180, opaque=True, pad=0.16), rgb_only=True)
# favicon — small squircle
write_png('icons/favicon-32.png', 32, render(32, rounded=True))
print("done.")

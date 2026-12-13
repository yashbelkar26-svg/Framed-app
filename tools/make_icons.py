"""Generate the Framed clone icon set (original artwork, no assets from the app).

Black ground, thin white viewfinder frame, blue four-point spark.
Run: python3 tools/make_icons.py
"""

from PIL import Image, ImageDraw

S = 1024
BLUE = (29, 78, 216, 255)
WHITE = (255, 255, 255, 255)
TRANSPARENT = (0, 0, 0, 0)


def spark(draw, cx, cy, r, fill, notch=0.16):
    n = r * notch
    draw.polygon(
        [
            (cx, cy - r),
            (cx + n, cy - n),
            (cx + r, cy),
            (cx + n, cy + n),
            (cx, cy + r),
            (cx - n, cy + n),
            (cx - r, cy),
            (cx - n, cy - n),
        ],
        fill=fill,
    )


def frame(draw, inset, w, color, gap=90):
    """Viewfinder corners, not a closed rectangle."""
    x0, y0, x1, y1 = inset, inset, S - inset, S - inset
    lw = w
    # top-left
    draw.line([(x0, y0 + gap), (x0, y0), (x0 + gap, y0)], fill=color, width=lw)
    # top-right
    draw.line([(x1 - gap, y0), (x1, y0), (x1, y0 + gap)], fill=color, width=lw)
    # bottom-right
    draw.line([(x1, y1 - gap), (x1, y1), (x1 - gap, y1)], fill=color, width=lw)
    # bottom-left
    draw.line([(x0 + gap, y1), (x0, y1), (x0, y1 - gap)], fill=color, width=lw)


def main():
    # Full icon
    icon = Image.new("RGBA", (S, S), (0, 0, 0, 255))
    d = ImageDraw.Draw(icon)
    frame(d, 168, 26, (255, 255, 255, 210))
    spark(d, S // 2, S // 2, 168, BLUE)
    icon.convert("RGB").save("assets/icon.png")

    # Splash mark
    splash = Image.new("RGBA", (S, S), TRANSPARENT)
    ds = ImageDraw.Draw(splash)
    frame(ds, 150, 24, (255, 255, 255, 200))
    spark(ds, S // 2, S // 2, 190, BLUE)
    splash.save("assets/splash-icon.png")

    # Adaptive foreground: mark inside the 66% safe zone
    fg = Image.new("RGBA", (S, S), TRANSPARENT)
    df = ImageDraw.Draw(fg)
    frame(df, 240, 22, (255, 255, 255, 220))
    spark(df, S // 2, S // 2, 150, BLUE)
    fg.save("assets/android-icon-foreground.png")

    # Background plate
    bg = Image.new("RGBA", (S, S), (0, 0, 0, 255))
    bg.convert("RGB").save("assets/android-icon-background.png")

    # Monochrome: white silhouette only
    mono = Image.new("RGBA", (S, S), TRANSPARENT)
    dm = ImageDraw.Draw(mono)
    frame(dm, 240, 22, WHITE)
    spark(dm, S // 2, S // 2, 150, WHITE)
    mono.save("assets/android-icon-monochrome.png")

    # Web favicon
    icon.resize((64, 64), Image.LANCZOS).save("assets/favicon.png")
    print("icons written")


if __name__ == "__main__":
    main()

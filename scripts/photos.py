"""Builds the photo galleries on café pages from folders of photos.

Put a café's photos in a folder named after it, then run `npm run photos`:

    ~/Desktop/cafe-photos/khyber/       (the café's id or name, any capitals)
    ~/Desktop/Khyber/                   (also works)

Each photo is turned upright, shrunk so it loads fast, and saved without its
hidden data (location, camera, date). Results go in public/photos/gallery/ and
gallery.json. A café whose folder is empty loses its gallery; a café with no
folder keeps whatever gallery it already had.
"""

import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'photos' / 'gallery'
MANIFEST = ROOT / 'gallery.json'
SOURCES = [Path.home() / 'Desktop' / 'cafe-photos', Path.home() / 'Desktop']
PHOTO_TYPES = {'.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif'}
FULL_SIZE = 1600   # longest side of the big photo
THUMB_SIZE = 600   # longest side of the grid photo


def slug(text):
    return re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')


def load_places():
    """Reads each café's id and name from data.js."""
    src = (ROOT / 'data.js').read_text()
    return re.findall(r"id: '([^']+)',[\s\S]*?name: '([^']+)'", src.split('export const MOODS')[0])


def folder_for(place_id, name):
    for base in SOURCES:
        if not base.is_dir():
            continue
        for d in sorted(base.iterdir()):
            s = slug(d.name)
            if d.is_dir() and s and (s == place_id or s == slug(name) or place_id.startswith(s) or slug(name).startswith(s)):
                return d
    return None


def open_photo(path, tmp):
    # Pillow can't read iPhone HEIC photos, so convert those with macOS's sips first
    if path.suffix.lower() in {'.heic', '.heif'}:
        jpg = Path(tmp) / (path.stem + '.jpg')
        subprocess.run(['sips', '-s', 'format', 'jpeg', str(path), '--out', str(jpg)], check=True, capture_output=True)
        path = jpg
    img = ImageOps.exif_transpose(Image.open(path))
    return img.convert('RGB')


def save(img, size, dest):
    copy = img.copy()
    copy.thumbnail((size, size), Image.LANCZOS)
    # Saving without exif= drops all hidden data, including GPS location
    copy.save(dest, 'JPEG', quality=82, optimize=True, progressive=True)
    return copy.size


def main():
    global SOURCES
    if len(sys.argv) > 1:  # optional: a different folder of café folders
        SOURCES = [Path(sys.argv[1]).expanduser()]
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    for place_id, name in load_places():
        folder = folder_for(place_id, name)
        if not folder:
            continue
        files = sorted(f for f in folder.iterdir() if f.suffix.lower() in PHOTO_TYPES)
        dest = OUT / place_id
        shutil.rmtree(dest, ignore_errors=True)
        if not files:
            manifest.pop(place_id, None)
            print(f'{name}: folder {folder} has no photos')
            continue
        dest.mkdir(parents=True)
        photos = []
        with tempfile.TemporaryDirectory() as tmp:
            for n, f in enumerate(files, 1):
                img = open_photo(f, tmp)
                w, h = save(img, FULL_SIZE, dest / f'{n:02d}.jpg')
                save(img, THUMB_SIZE, dest / f'{n:02d}-small.jpg')
                photos.append({'src': f'gallery/{place_id}/{n:02d}.jpg', 'thumb': f'gallery/{place_id}/{n:02d}-small.jpg', 'w': w, 'h': h})
        manifest[place_id] = photos
        print(f'{name}: {len(photos)} photos from {folder}')
    MANIFEST.write_text(json.dumps(manifest, indent=2) + '\n')


if __name__ == '__main__':
    sys.exit(main())

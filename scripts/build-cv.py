#!/usr/bin/env python3
"""Build files/vu_the_dung_cv.pdf from cv/index.html.

cv/index.html is the single source of the CV: edit it, then run this script to
regenerate the PDF that the site links to. The page's print stylesheet
(cv/cv-print.css) turns the two-column web layout into one A4 column.

    python3 scripts/build-cv.py

Requires Google Chrome (set CHROME to override the browser path) and a network
connection so the Inter web font loads before printing. The script fails if the
PDF runs past two pages.
"""
import os
import pathlib
import re
import shutil
import subprocess
import sys

REPO = pathlib.Path(__file__).resolve().parent.parent
SOURCE = REPO / "cv" / "index.html"
TARGET = REPO / "files" / "vu_the_dung_cv.pdf"
MAX_PAGES = 2

# Chrome locations to try when CHROME is not set in the environment.
CHROME_CANDIDATES = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "google-chrome",
    "chromium",
]


def find_chrome():
    """Return a usable Chrome/Chromium executable, or exit with guidance."""
    candidates = [os.environ["CHROME"]] if os.environ.get("CHROME") else CHROME_CANDIDATES
    for candidate in candidates:
        resolved = candidate if os.path.isfile(candidate) else shutil.which(candidate)
        if resolved:
            return resolved
    sys.exit("Chrome not found. Install Google Chrome or set CHROME to its path.")


def count_pages(pdf_path):
    """Count pages without extra dependencies: one /Type /Page object per page."""
    return len(re.findall(rb"/Type\s*/Page[^s]", pdf_path.read_bytes()))


def main():
    if not SOURCE.exists():
        sys.exit(f"Missing CV source: {SOURCE}")

    subprocess.run(
        [
            find_chrome(),
            "--headless",
            "--disable-gpu",
            "--no-pdf-header-footer",
            # Give the web font time to load before the page is printed.
            "--virtual-time-budget=8000",
            f"--print-to-pdf={TARGET}",
            SOURCE.as_uri(),
        ],
        check=True,
        capture_output=True,
    )

    pages = count_pages(TARGET)
    print(f"Wrote {TARGET.relative_to(REPO)} ({pages} page{'s' if pages != 1 else ''})")
    if pages > MAX_PAGES:
        sys.exit(f"The CV runs to {pages} pages; trim it to {MAX_PAGES}.")


if __name__ == "__main__":
    main()

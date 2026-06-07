"""Remove background from ANTO_bg.mp4 using rembg (human segmentation)."""
import subprocess
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
INPUT = ROOT / "public" / "videos" / "ANTO_bg.mp4"
OUTPUT = ROOT / "public" / "videos" / "ANTO_bg.webm"
FRAMES_IN = ROOT / "public" / "videos" / "_frames_in"
FRAMES_OUT = ROOT / "public" / "videos" / "_frames_out"


def main() -> None:
    FRAMES_IN.mkdir(exist_ok=True)
    FRAMES_OUT.mkdir(exist_ok=True)

    print("Extracting frames…")
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(INPUT),
            "-an",
            str(FRAMES_IN / "frame_%04d.png"),
        ],
        check=True,
    )

    files = sorted(FRAMES_IN.glob("frame_*.png"))
    total = len(files)
    print(f"Processing {total} frames with u2net_human_seg…")

    session = new_session("u2net_human_seg")
    for i, path in enumerate(files):
        result = remove(Image.open(path), session=session)
        result.save(FRAMES_OUT / path.name)
        if i % 12 == 0 or i == total - 1:
            print(f"  {i + 1}/{total}")

    print("Encoding transparent WebM…")
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-framerate",
            "24",
            "-start_number",
            "1",
            "-i",
            str(FRAMES_OUT / "frame_%04d.png"),
            "-vf",
            "format=rgba",
            "-frames:v",
            str(total),
            "-r",
            "24",
            "-vsync",
            "cfr",
            "-frame_pts",
            "1",
            "-video_track_timescale",
            "24000",
            "-t",
            "10",
            "-c:v",
            "libvpx-vp9",
            "-pix_fmt",
            "yuva420p",
            "-crf",
            "18",
            "-b:v",
            "0",
            "-auto-alt-ref",
            "0",
            "-an",
            str(OUTPUT),
        ],
        check=True,
    )

    probe = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(OUTPUT),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    duration = float(probe.stdout.strip())
    if abs(duration - 10.0) > 0.05:
        raise RuntimeError(f"Expected 10s output, got {duration}s")

    size_mb = OUTPUT.stat().st_size / (1024 * 1024)
    print(f"Done: {OUTPUT} ({size_mb:.1f} MB)")


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError as exc:
        sys.exit(exc.returncode)

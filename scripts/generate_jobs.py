"""Generate the static fresher-only JSON dataset for the frontend."""

import json
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from jobfeed.feed import fresher_feed, load


def generate_jobs() -> None:
    source_path = REPO_ROOT / "data" / "jobs.json"
    dest_path = REPO_ROOT / "frontend" / "public" / "jobs.json"

    raw_jobs = load(str(source_path))
    fresher_jobs = fresher_feed(raw_jobs)

    # Sort newest posted_on first, using ascending id as a deterministic tie-breaker.
    fresher_jobs.sort(key=lambda job: job["id"])
    fresher_jobs.sort(key=lambda job: job["posted_on"], reverse=True)

    dest_path.parent.mkdir(parents=True, exist_ok=True)
    with dest_path.open("w", encoding="utf-8") as f:
        json.dump(fresher_jobs, f, indent=2)
        f.write("\n")

    cities = sorted({job["city"] for job in fresher_jobs})
    print(f"Source jobs: {len(raw_jobs)}")
    print(f"Fresher jobs written: {len(fresher_jobs)}")
    print(f"Normalized cities ({len(cities)}): {', '.join(cities)}")
    print(f"Output file: {dest_path}")


if __name__ == "__main__":
    generate_jobs()

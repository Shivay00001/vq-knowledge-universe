#!/usr/bin/env python3
"""Run the Knowledge Universe Android tasks with Google Artemis.

Two ways to run:
  1. The Artemis Python SDK (preferred). Install `artemis-client` and point
     ARTEMIS_BASE_URL at a running Artemis host.
  2. The Artemis CLI, through `uv run artemis run "<task>" --profile pro`.

Nothing is installed by this script. See README.md for setup.
"""

from __future__ import annotations

import argparse
import asyncio
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

TASKS_FILE = Path(__file__).with_name("tasks.json")


def load_tasks() -> list[dict]:
    with TASKS_FILE.open(encoding="utf-8") as fh:
        return json.load(fh)


async def run_with_sdk(tasks: list[dict], profile: str, device: str | None) -> int:
    try:
        from artemis_client import ArtemisClient  # type: ignore
    except ImportError:
        return 2

    base_url = os.environ.get("ARTEMIS_BASE_URL", "http://127.0.0.1:8000")
    token = os.environ.get("ARTEMIS_TOKEN")
    client = ArtemisClient(base_url, token=token, device_serial=device)
    devices = await client.list_devices()
    if not devices:
        print("No Android device reported by the Artemis host.", file=sys.stderr)
        return 1
    serial = device or devices[0].serial
    failures = 0
    for task in tasks:
        print(f"\n=== {task['name']} ===")
        result = await client.run(task["task"], profile=profile, device_serial=serial)
        print(f"status={result.status} task={result.task_id}")
        if not result.succeeded:
            failures += 1
            print(f"FAILED: {result.error or result.status}", file=sys.stderr)
    return 1 if failures else 0


def run_with_cli(tasks: list[dict], profile: str) -> int:
    uv = shutil.which("uv")
    if not uv:
        print("Install uv (https://docs.astral.sh/uv/) or the artemis-client SDK.", file=sys.stderr)
        return 2
    failures = 0
    for task in tasks:
        print(f"\n=== {task['name']} ===")
        cmd = [uv, "run", "artemis", "run", task["task"], "--profile", profile]
        code = subprocess.run(cmd, check=False).returncode
        if code != 0:
            failures += 1
            print(f"FAILED: {task['name']} (exit {code})", file=sys.stderr)
    return 1 if failures else 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Run Knowledge Universe tasks with Artemis.")
    parser.add_argument("--profile", default="pro", choices=["flash", "pro"])
    parser.add_argument("--task", help="Run one task id from tasks.json")
    parser.add_argument("--device", help="Android device serial, e.g. emulator-5554")
    parser.add_argument("--cli", action="store_true", help="Use the Artemis CLI instead of the SDK")
    args = parser.parse_args()

    tasks = load_tasks()
    if args.task:
        tasks = [t for t in tasks if t["id"] == args.task]
        if not tasks:
            print(f"Unknown task id: {args.task}", file=sys.stderr)
            return 2

    if args.cli:
        return run_with_cli(tasks, args.profile)

    code = asyncio.run(run_with_sdk(tasks, args.profile, args.device))
    if code == 2:
        print("artemis-client not found; falling back to `uv run artemis`.", file=sys.stderr)
        return run_with_cli(tasks, args.profile)
    return code


if __name__ == "__main__":
    raise SystemExit(main())

# Artemis on-device tests — Knowledge Universe

These are plain-English Android tasks for Google Artemis
(https://github.com/google/artemis). They test the installed app on a real phone
or an emulator. They are not run in this workspace and were not run for this
build.

## Files

- `tasks.json` — 6 tasks: open, chapter list, read a note, search, settings,
  offline.
- `run_artemis.py` — runs the tasks with the Artemis Python SDK
  (`artemis-client`), with a fallback to the Artemis CLI.
- `.env.example` — the environment values Artemis needs.

## What you need

- Python 3.12+ and `uv`.
- An Android phone with USB debugging on, or an emulator (API 26 or newer).
- A model API key for Artemis. A Gemini key from Google AI Studio is the
  default and simplest option.
- The app installed on that device: `adb install -r KnowledgeUniverse-1.1.0.apk`.
- The Artemis host running on this machine, or on a machine you can reach.

## Setup

```bash
# 1. Get Artemis and start its host.
git clone https://github.com/google/artemis.git
cd artemis
./start.sh            # opens the console at http://127.0.0.1:8000

# 2. Put a model key in the Artemis .env (never in this repo).
cp .env.example .env
# Edit .env and set GEMINI_API_KEY=... (or one other provider key).

# 3. Check that the phone is visible.
adb devices
```

If you only want the SDK on your own machine:

```bash
uv add "artemis-client @ git+https://github.com/google/artemis.git#subdirectory=packages/artemis-client"
```

## Run

From this folder:

```bash
cp .env.example .env        # fill ARTEMIS_BASE_URL and ARTEMIS_TOKEN if needed
set -a; . ./.env; set +a

# All 6 tasks, pro profile (planning and verification).
uv run --with "artemis-client @ git+https://github.com/google/artemis.git#subdirectory=packages/artemis-client" \
  python run_artemis.py --profile pro

# One task.
uv run --with "artemis-client @ git+https://github.com/google/artemis.git#subdirectory=packages/artemis-client" \
  python run_artemis.py --task offline

# CLI route, exactly as Artemis documents it.
uv run artemis run "$(python -c 'import json;print(json.load(open("tests/artemis/tasks.json"))[0]["task"])')" --profile pro
```

`run_artemis.py` picks the first connected device. Use `--device emulator-5554`
to choose another.

## Task list

| id | Flow | Pass condition |
| --- | --- | --- |
| open | Launch the app | Home screen shows the title, Download link and domain list |
| chapter-list | Volumes tab → volume | A volume page shows parts or chapters |
| read-note | Domain → Cosmology → Big Bang Theory | English and Hindi note are readable |
| search | Search “monsoon” | Results appear with a match reason; one opens a note |
| settings | Plan → Settings | Start date and Reset progress are shown |
| offline | Airplane mode → open app | Home and a note still load |

## Notes

- Artemis uses an accessibility helper on the device. The first run may install
  it; the default `ARTEMIS_HELPER_AUTO_INSTALL=true` allows that.
- One task per device at a time. Keep the screen awake (`ARTEMIS_KEEP_DEVICE_AWAKE=true`).
- A failed task is not automatically a product bug: read the Artemis trace
  screenshot before you change the app.
- Store the model key in the Artemis `.env` only. Do not commit it and do not put
  it in this repository.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
Jamfbreak is a Windows CLI and GUI tool for bypassing MDM restrictions on supervised iOS devices using a validated settings-only backup restore. The architecture uses a "fail-closed" pipeline: detection -> validation -> atomic modification -> verification -> restore -> controlled reboot.

## Key Architectural Principles
- **No Firmware Writes**: The tool deliberately avoids firmware-flashing tools (`idevicerestore`, `irecovery`, `IPSW`).
- **Validated Pipeline**: Every device modification is guarded by pre-restore validation (`Manifest.plist` parsing, index integrity, etc.) and post-edit verification.
- **Controlled Reboot**: Device restarts are only invoked via `idevicerestart` AFTER a successful backup restore (`idevicebackup2` exit code 0).
- **Settings-Only**: The pipeline restricts restores to system configuration files via `--system --settings --skip-apps`.

## Common Development Commands

### Frontend (GUI)
- **Install dependencies**: `cd frontend && npm install`
- **Start dev server (Hot-reload)**: `cd frontend && npm run dev`
- **Build frontend bundle (for Python GUI)**: `cd frontend && npm run build` (then run `python scripts/build_gui.py` to bundle)

### Python (Backend)
- **Run tests (Safety critical)**: `python -m tests.smoke_test`
- **Lint/Syntax Check**: `python -m compileall -q jamfbreak scripts tests`
- **Run CLI**: `python -m jamfbreak.patcher`
- **Run GUI**: `python -m jamfbreak.gui`

## Development Notes
- **`rodo_pipeline.py`**: The "brain" of the tool. Any changes to validation or restore logic must be accompanied by updated tests in `tests/smoke_test.py`.
- **`device.py`**: Wraps the required Windows `libimobiledevice` binaries (`idevicebackup2`, `idevicerestart`, etc.).
- **Privacy Gate**: `scripts/check_public_tree.py` is mandatory. Do not commit binaries, backups, or personal paths.
- **Testing**: Before any PR, `tests/smoke_test.py` must pass. It encodes the bootloop safety safeguards.

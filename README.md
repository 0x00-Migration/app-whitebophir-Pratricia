# WBO Whiteboard → Dopame OS

Star Hunter 2026 migration repository.

- Event ID: `whitebophir`
- Upstream: https://github.com/lovasoa/whitebophir
- License: AGPL-3.0
- Tier: C (10 points), difficulty 2/10

## Core features

- [ ] Pen, line, rectangle and text tools all draw
- [ ] Eraser works
- [ ] Two windows open the same board and drawing appears in real time
- [ ] After drawing, wait a few seconds and close; reopening keeps the board
- [ ] Download the board as SVG

## Status

Phase 1: scaffold inspection and migration planning.

## Migration notes

- No database. Each board is persisted as an SVG file in the Dopame app data directory.
- The app window has no address bar, so opening a second window/board needs an in-app entry.
- Real-time sync uses socket.io; verify it works under Bun and the private socket runtime.

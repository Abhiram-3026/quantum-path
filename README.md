# Quantum Path — PQC Project Tracker

This archive contains the complete source of the published tracker: HTML, CSS, JavaScript and the 112-day roadmap with all 10 phases.

## Run locally (Windows)
1. Extract the ZIP.
2. Open the extracted Quantum_Path folder in VS Code.
3. Open the terminal in that folder.
4. Run:
   py -m http.server 8000 --bind 127.0.0.1 --directory dist
5. Open http://localhost:8000 in your browser.
6. Stop the server with Ctrl+C.

On Linux or macOS use:
   python3 -m http.server 8000 --bind 127.0.0.1 --directory dist

No npm installation, build command, backend or database is required.
You can preview dist/index.html directly, but local HTTP serving is recommended for reliable browser storage.

## Files
- dist/index.html: page shell and navigation
- dist/style.css: responsive visual design
- dist/app.js: progress, notes, calendar, checklist and backup logic
- dist/roadmap.js: 112-day curriculum, phases, prerequisites and resource links
- .openai/hosting.json: original hosting metadata (not required for local use)

## Saving project progress
The tracker uses browser localStorage. Local use and the published site have separate storage.
To transfer your saved work, export a JSON backup from the published site and import it into the local tracker under Settings & backup.
Export backups regularly. No personal progress or credentials are included in the ZIP.

Source commit: 3702ae1665f30351f0a4652748ff133edfc960dd

# Sparkdo-Kickoff

Google Apps Script project. Follow the `apps-script` skill for the edit/commit/push loop, testing and the end-of-session wrap-up. Generic Apps Script rules live in that skill; this file holds only what is true of this project.

## This project

- Google account: franziska@webbird.com.au. clasp must be signed in as this account.
- Container: none (standalone script)
- Script ID: `1hyRKOxWJb0kicYFpFpZJ-2XRSOAwtZb_NFOT5CytUTwn8j8yW1DTp9Qe` (editor: https://script.google.com/d/1hyRKOxWJb0kicYFpFpZJ-2XRSOAwtZb_NFOT5CytUTwn8j8yW1DTp9Qe/edit)
- Purpose: one-click project setup. A client row in the tracking sheet becomes a Drive folder `<Client> - <Project>` with subfolders 01_Admin, 02_Assets, 03_WIP and 04_Finals, and the folder URL is written back to the row. Later: copy master templates (brief, proposal, asset checklist) into the subfolders via `TEMPLATES` in Code.js.
- Functions to run by hand: `setup()` (idempotent: creates the sheet/root folder only when their Script Properties are empty, and replaces the open trigger)
- Triggers: installable on-open trigger on the tracking sheet -> `onSheetOpen` adds the **Sparkdo -> Kick off selected row(s)** menu (`kickoffSelected`). Standalone script, so the menu only exists through this trigger.
- Script Properties: `SHEET_ID` (tracking spreadsheet "Sparkdo Projects"), `PARENT_FOLDER_ID` (root Drive folder "Sparkdo Clients"). Both are set by `setup()`; set them by hand to point at an existing sheet or folder.

## Testing

1. Run `setup` in the editor (first run asks for Sheets, Drive and trigger permissions). The log prints the sheet and folder URLs.
2. Open the sheet, reload it, add a row (Client, Project), select it, and choose **Sparkdo -> Kick off selected row(s)**.
3. Check: the folder and four subfolders appear under Sparkdo Clients; Folder URL and Created are filled in. Running it again on the same row skips the row.

## Keep stable

Tab `Projects`, header names in row 1: `Client`, `Project`, `Folder URL`, `Created`. Columns are found by header name, so their order may change, but the names may not. Folder naming `<Client> - <Project>` and the subfolder names: existing workspaces are found by these names.

## Lessons

Project-specific gotchas, added at the end-of-session wrap-up.

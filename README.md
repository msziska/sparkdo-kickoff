# Sparkdo-Kickoff

One-click project setup: turns a client row in Google Sheets into an organised
workspace in Google Drive.

## What it does

Each project is one row in the **Sparkdo Projects** Google Sheet. Kicking off a row:

1. Creates a folder named `<Client> - <Project>` inside **Sparkdo Clients** in Drive.
2. Adds four subfolders: `01_Admin`, `02_Assets`, `03_WIP` and `04_Finals`.
3. Writes the folder link and today's date back into the row, so the workspace is one click away.

Rows that already have a folder link are skipped, so the same project can't be
created twice. Copying starter templates (brief, proposal, asset checklist) into
the subfolders is built in: it switches on once the master files are listed in
`TEMPLATES` at the top of `Code.js`.

## How to use it

**One-time setup:** open the
[script editor](https://script.google.com/d/1hyRKOxWJb0kicYFpFpZJ-2XRSOAwtZb_NFOT5CytUTwn8j8yW1DTp9Qe/edit),
choose `setup`, click **Run** and approve the permissions. This creates the
sheet, the Drive folder and the menu. The Execution log shows the sheet's link.

**For each new project:**

1. Open the **Sparkdo Projects** sheet.
2. Fill in **Client** and **Project** on a new row.
3. Select the row. You can select several rows to set up more than one project at once.
4. Click **Sparkdo → Kick off selected row(s)** in the menu bar.
5. A message in the corner confirms it's done. Click the link in **Folder URL** to open the workspace.

**Keep in mind:**

- Don't rename the column headings (`Client`, `Project`, `Folder URL`, `Created`). The script finds its columns by these names.
- If the **Sparkdo** menu is missing, reload the sheet.

---

## Working on the code
Google Apps Script project. Code lives here and is tracked with git
(GitHub: msziska). clasp syncs it with Google.

All commands below start from a **freshly opened PowerShell window**.

## Open the project and edit the code

```powershell
cd C:\Users\info\code\sparkdo-kickoff
notepad Code.js
```

Paste or edit, then save and close Notepad.

## Save your changes to GitHub

```powershell
cd C:\Users\info\code\sparkdo-kickoff
git status
git add -A
git commit -m "Describe what changed"
git push
```

`git status` lists the files you changed. `git log --oneline` shows past saves.

## One-time Google setup (once per computer)

```powershell
npm install -g @google/clasp
clasp login
```

Also turn on "Google Apps Script API" at https://script.google.com/home/usersettings

## Link this folder to Google (once per project)

Existing script (find its Script ID in the Apps Script editor under Project Settings):

```powershell
cd C:\Users\info\code\sparkdo-kickoff
clasp clone <SCRIPT_ID> --rootDir .
```

Or create a new one: `clasp create --type standalone --title "Sparkdo-Kickoff" --rootDir .`

## Sync with Google

```powershell
cd C:\Users\info\code\sparkdo-kickoff
clasp push          # send local code to Google
clasp pull          # fetch edits made in the online editor
clasp open-script   # open it in the browser
```

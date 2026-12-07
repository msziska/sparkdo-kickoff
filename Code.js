/**
 * Sparkdo-Kickoff: turn one client row in the tracking sheet into a Drive workspace.
 *
 * Run setup() once from the editor. It creates the tracking sheet and the root
 * Drive folder (if their IDs aren't in Script Properties yet) and adds a
 * "Sparkdo" menu to the sheet.
 */

// ---- Settings ----
const TAB_NAME = 'Projects';
const HEADERS = ['Client', 'Project', 'Folder URL', 'Created'];
const SUBFOLDERS = ['01_Admin', '02_Assets', '03_WIP', '04_Finals'];

// Starter templates copied into each new workspace. {client} and {project} are
// filled in. Leave empty until the master files exist.
// Example: { id: '<Drive file ID>', folder: '01_Admin', name: '{client} - Creative Brief' }
const TEMPLATES = [];

// ---- Setup ----

function setup() {
  const props = PropertiesService.getScriptProperties();

  let sheetId = props.getProperty('SHEET_ID');
  if (!sheetId) {
    const ss = SpreadsheetApp.create('Sparkdo Projects');
    const tab = ss.getSheets()[0].setName(TAB_NAME);
    tab.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    tab.setFrozenRows(1);
    sheetId = ss.getId();
    props.setProperty('SHEET_ID', sheetId);
  }

  if (!props.getProperty('PARENT_FOLDER_ID')) {
    props.setProperty('PARENT_FOLDER_ID', DriveApp.createFolder('Sparkdo Clients').getId());
  }

  // Replace any earlier open trigger so setup can be re-run safely.
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'onSheetOpen')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('onSheetOpen').forSpreadsheet(sheetId).onOpen().create();

  Logger.log('Tracking sheet: https://docs.google.com/spreadsheets/d/%s/edit', sheetId);
  Logger.log('Client folders: https://drive.google.com/drive/folders/%s', props.getProperty('PARENT_FOLDER_ID'));
}

function onSheetOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Sparkdo')
    .addItem('Kick off selected row(s)', 'kickoffSelected')
    .addToUi();
}

// ---- Kickoff ----

function kickoffSelected() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const tab = SpreadsheetApp.getActiveSheet();
    const col = columnIndex_(tab);
    const root = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('PARENT_FOLDER_ID'));

    const rows = new Set();
    SpreadsheetApp.getActiveRangeList().getRanges().forEach(r => {
      for (let i = r.getRow(); i < r.getRow() + r.getNumRows(); i++) if (i > 1) rows.add(i);
    });

    const done = [], skipped = [];
    rows.forEach(row => {
      const values = tab.getRange(row, 1, 1, tab.getLastColumn()).getValues()[0];
      const client = String(values[col.Client]).trim();
      const project = String(values[col.Project]).trim();
      if (!client || !project || values[col['Folder URL']]) { skipped.push(row); return; }

      const folder = kickoff_(root, client, project);
      tab.getRange(row, col['Folder URL'] + 1).setValue(folder.getUrl());
      tab.getRange(row, col.Created + 1).setValue(new Date());
      done.push(row);
    });

    SpreadsheetApp.getActive().toast(
      `Created ${done.length} workspace(s).` +
      (skipped.length ? ` Skipped row(s) ${skipped.join(', ')}: missing Client/Project or already has a folder.` : ''),
      'Sparkdo', 10);
  } finally {
    lock.releaseLock();
  }
}

/** Builds (or completes) the workspace. Reuses existing folders, so a retry never duplicates. */
function kickoff_(root, client, project) {
  const parent = getOrCreateFolder_(root, `${client} - ${project}`);
  const subs = {};
  SUBFOLDERS.forEach(name => subs[name] = getOrCreateFolder_(parent, name));

  TEMPLATES.forEach(t => {
    const target = subs[t.folder] || parent;
    const name = t.name.replace('{client}', client).replace('{project}', project);
    if (!target.getFilesByName(name).hasNext()) DriveApp.getFileById(t.id).makeCopy(name, target);
  });
  return parent;
}

function getOrCreateFolder_(parent, name) {
  const existing = parent.getFoldersByName(name);
  return existing.hasNext() ? existing.next() : parent.createFolder(name);
}

function columnIndex_(tab) {
  const header = tab.getRange(1, 1, 1, tab.getLastColumn()).getValues()[0].map(h => String(h).trim());
  const col = {};
  HEADERS.forEach(h => {
    const i = header.indexOf(h);
    if (i < 0) throw new Error(`Column "${h}" not found in row 1 of "${tab.getName()}".`);
    col[h] = i;
  });
  return col;
}

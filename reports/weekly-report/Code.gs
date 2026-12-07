/**
 * Adds the HA Ops Tools menu when the spreadsheet opens.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('HA Ops Tools')
    .addItem('Open Ops Sidebar', 'showOpsSidebar')
    .addToUi();
}

/**
 * Displays the HA Ops Tools sidebar.
 */
function showOpsSidebar() {
  const html = HtmlService.createHtmlOutputFromFile('Sidebar')
    .setTitle('HA Ops Tools')
    .setWidth(300);
  SpreadsheetApp.getUi().showSidebar(html);
}

/**
 * Returns a direct PDF download URL for Weekly Operations Report
 * (Landscape, Fit to 1 page wide, no gridlines).
 *
 * @returns {string} Direct PDF export URL for the report tab.
 * @throws {Error} If the "Weekly Operations Report" tab is missing.
 */
function getWeeklyReportPdfUrl() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Weekly Operations Report');
  if (!sheet) {
    throw new Error('Tab "Weekly Operations Report" not found.');
  }

  const ssId = ss.getId();
  const gid = sheet.getSheetId();

  return (
    'https://docs.google.com/spreadsheets/d/' +
    ssId +
    '/export' +
    '?format=pdf' +
    '&gid=' + gid +
    '&size=letter' +
    '&portrait=false' +
    '&fitw=true' +
    '&sheetnames=false' +
    '&printtitle=false' +
    '&pagenumbers=true' +
    '&gridlines=false' +
    '&fzr=false'
  );
}

/**
 * Caches static values from "Feed" into "Feed Backup".
 * Blocks backup if key IMPORTRANGE or section anchor cells are empty, in error, or loading.
 *
 * @returns {{ok: boolean, message: string}} Result status and message.
 * @throws {Error} If the "Feed" tab is missing.
 */
function backupFeedTab() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const feed = ss.getSheetByName('Feed');
  if (!feed) {
    throw new Error('Tab "Feed" not found.');
  }

  // Guardrail: check key section anchor cells before overwriting backup
  const anchors = [
    { cell: 'A4', label: 'Inventory Plan' },
    { cell: 'I4', label: 'Shipping Dashboard' },
    { cell: 'Q4', label: 'Account & Channel Health' },
    { cell: 'X4', label: 'A/B Tests' },
    { cell: 'AR7', label: 'Listing Updates Impact' },
    { cell: 'CL4', label: 'Promo & Pricing Tracker' },
    { cell: 'DC8', label: 'Shipping Tracker POs' },
    { cell: 'A91', label: 'Inventory Plan Detail' }
  ];

  const badAnchors = anchors
    .map(anchor => ({
      cell: anchor.cell,
      label: anchor.label,
      value: feed.getRange(anchor.cell).getDisplayValue().trim()
    }))
    .filter(
      item =>
        !item.value ||
        item.value.startsWith('#') ||
        item.value.toLowerCase().startsWith('loading')
    );

  if (badAnchors.length > 0) {
    const details = badAnchors
      .map(item => item.cell + ' (' + item.label + ')')
      .join(', ');
    console.warn('Feed backup skipped due to invalid anchor cells: ' + details);
    return {
      ok: false,
      message:
        'Backup skipped: anchor cell(s) ' +
        details +
        ' are empty, loading, or showing an error (#REF!/#N/A). Your previous backup was preserved.'
    };
  }

  const dataRange = feed.getDataRange();
  const values = dataRange.getValues();
  if (values.length === 0 || values[0].length === 0) {
    console.warn('Feed backup skipped: Feed tab returned no rows.');
    return {
      ok: false,
      message: 'Backup skipped: "Feed" tab is empty. Your previous backup was preserved.'
    };
  }

  let backup = ss.getSheetByName('Feed Backup');
  if (!backup) {
    backup = ss.insertSheet('Feed Backup');
  } else {
    backup.clearContents();
  }

  backup.getRange(1, 1, values.length, values[0].length).setValues(values);

  const timestamp = Utilities.formatDate(
    new Date(),
    ss.getSpreadsheetTimeZone(),
    'yyyy-MM-dd HH:mm:ss'
  );
  backup.getRange('A1').setNote('Last cached from Feed: ' + timestamp);
  console.log('Feed backup completed: ' + values.length + ' rows cached at ' + timestamp);

  return {
    ok: true,
    message: 'Feed cached to "Feed Backup" at ' + timestamp + ' (' + values.length + ' rows).'
  };
}

/**
 * Exports Weekly Operations Report as structured JSON for GitHub archiving.
 * Blocks export if any exported KPI, metadata, or table cell contains a formula error or loading state.
 *
 * @returns {{filename: string, json: string}} Date-based filename and formatted JSON string.
 * @throws {Error} If the "Weekly Operations Report" tab is missing or contains error/loading cells.
 */
function exportWeeklyReportJson() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Weekly Operations Report');
  if (!sheet) {
    throw new Error('Tab "Weekly Operations Report" not found.');
  }

  const timeZone = ss.getSpreadsheetTimeZone();
  const val = a1 => sheet.getRange(a1).getDisplayValue().trim();

  // Detects placeholder rows like "No active tasks tagged for Priority Next Week"
  const isPlaceholderRow = row => {
    const first = (row[0] || '').trim();
    const restEmpty = row.slice(1).every(cell => (cell || '').trim() === '');
    return restEmpty && /^no\s+(active|open|pending)\b/i.test(first);
  };

  // Helper: converts a table range (first row = headers) into an array of objects
  const readTable = a1Range => {
    const rows = sheet.getRange(a1Range).getDisplayValues();
    if (rows.length < 2) return [];
    const headers = rows[0].map(h => h.trim());
    return rows
      .slice(1)
      .filter(r => r.some(cell => cell.trim() !== '') && !isPlaceholderRow(r))
      .map(r => {
        const obj = {};
        headers.forEach((h, idx) => {
          if (h) obj[h] = (r[idx] || '').trim();
        });
        return obj;
      });
  };

  // A/B Tests table (headers in B54:J54, data rows in B55:J63)
  const abRows = sheet
    .getRange('B55:J63')
    .getDisplayValues()
    .filter(r => r[0].trim() !== '' && !isPlaceholderRow(r))
    .map(r => ({
      experiment_name: r[0].trim(),
      status: r[1].trim(),
      type: r[2].trim(),
      start_date: r[3].trim(),
      initial_results_date: r[4].trim(),
      conv_a: r[5].trim(),
      conv_b: r[6].trim(),
      diff_a_b: r[7].trim(),
      notes: r[8].trim()
    }));

  // Inbound Pipeline Summary key-value pairs (J21:K27)
  const pipelineSummary = {};
  sheet
    .getRange('J21:K27')
    .getDisplayValues()
    .forEach(r => {
      const k = r[0].replace(':', '').trim();
      if (k) pipelineSummary[k] = r[1].trim();
    });

  const weekOfRange = sheet.getRange('G3');
  const weekOfDisplay = weekOfRange.getDisplayValue().trim();
  const weekOf = normalizeIsoDate_(
    weekOfRange.getValue(),
    weekOfDisplay,
    timeZone
  );

  // Read last Feed Backup timestamp from note if available
  const feedBackupSheet = ss.getSheetByName('Feed Backup');
  const feedBackupNote = feedBackupSheet ? feedBackupSheet.getRange('A1').getNote().trim() : '';
  const feedBackupLastCached = feedBackupNote.replace(/^Last cached from Feed:\s*/i, '') || null;

  const payload = {
    metadata: {
      schema_version: '2.0',
      title: val('B2') || 'Hungry Artisan | Weekly Operations Report',
      reporting_period: val('C3'),
      week_of: weekOf,
      prepared_by: val('I3'),
      report_date: val('K3') || weekOf,
      exported_at: new Date().toISOString(),
      feed_backup_last_cached: feedBackupLastCached
    },
    kpis: {
      open_cases: val('B6'),
      overdue_stale_cases: val('D6'),
      pending_approvals: val('F6'),
      inventory_supply_status: val('H6'),
      account_listing_health: val('J6')
    },
    inventory_and_supply: {
      replenishment_and_po_actions: readTable('B11:K17'),
      stock_out_projection: val('C18'),
      po_checks: val('I18'),
      inbound_arrivals: readTable('B20:I28'),
      inbound_pipeline_summary: pipelineSummary,
      replenishment_log_mcd: readTable('B33:K40')
    },
    account_and_channel_health: readTable('B43:K49'),
    listing_updates_and_ab_tests: {
      summary: val('B53'),
      experiments: abRows,
      main_image_impact_note: val('B65'),
      main_image_impact: readTable('B66:K70'),
      promotional_alerts_note: val('B72'),
      promotional_alerts: readTable('B73:K83')
    },
    open_cases: readTable('B86:K90'),
    pending_approvals: readTable('B93:I99'),
    priorities: {
      this_week: readTable('B102:K113'),
      next_week: readTable('B115:K125')
    }
  };

  // Validate raw Week Of display value before normalization and all exported payload values
  const invalidCells = findInvalidExportValues_({
    'metadata.week_of (G3)': weekOfDisplay,
    payload: payload
  });
  if (invalidCells.length > 0) {
    const preview = invalidCells
      .slice(0, 5)
      .map(item => item.path + ' ("' + item.value + '")')
      .join(', ');
    const suffix = invalidCells.length > 5 ? ' (+' + (invalidCells.length - 5) + ' more)' : '';
    console.warn('Weekly report JSON export blocked due to invalid cells: ' + preview + suffix);
    throw new Error(
      'Export blocked: ' +
        invalidCells.length +
        ' cell(s) contain a formula error or are still loading (' +
        preview +
        suffix +
        '). Fix or wait for "Weekly Operations Report" to finish loading and try again.'
    );
  }

  const filename = 'weekly-operations-report-' + weekOf + '.json';
  console.log('Exported Weekly Operations Report JSON: ' + filename);

  return {
    filename: filename,
    json: JSON.stringify(payload, null, 2)
  };
}

/**
 * Recursively scans an export object for Sheets formula errors or loading states.
 *
 * @param {*} node Value, array, or object to inspect.
 * @param {string=} path Current dot/bracket path for error reporting.
 * @returns {Array<{path: string, value: string}>} List of invalid field paths and values.
 */
function findInvalidExportValues_(node, path) {
  const currentPath = path || '';
  const issues = [];
  const errorPattern = /^#(REF!|N\/A|VALUE!|NAME\?|ERROR!|DIV\/0!|NUM!|NULL!)$/i;
  const loadingPattern = /^loading(\.{3})?$/i;

  if (typeof node === 'string') {
    const trimmed = node.trim();
    if (errorPattern.test(trimmed) || loadingPattern.test(trimmed)) {
      issues.push({ path: currentPath || 'value', value: trimmed });
    }
    return issues;
  }

  if (Array.isArray(node)) {
    node.forEach((item, idx) => {
      issues.push(...findInvalidExportValues_(item, currentPath + '[' + idx + ']'));
    });
    return issues;
  }

  if (node && typeof node === 'object') {
    Object.keys(node).forEach(key => {
      const nextPath = currentPath ? currentPath + '.' + key : key;
      issues.push(...findInvalidExportValues_(node[key], nextPath));
    });
  }

  return issues;
}

/**
 * Normalizes a cell value to an ISO YYYY-MM-DD date string for safe filenames.
 *
 * @param {*} rawValue Raw cell value from getValue().
 * @param {string} displayValue Trimmed display string from getDisplayValue().
 * @param {string} timeZone Spreadsheet time zone.
 * @returns {string} ISO date string (YYYY-MM-DD).
 */
function normalizeIsoDate_(rawValue, displayValue, timeZone) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(displayValue)) {
    return displayValue;
  }
  if (rawValue instanceof Date && !isNaN(rawValue.getTime())) {
    return Utilities.formatDate(rawValue, timeZone, 'yyyy-MM-dd');
  }
  if (displayValue) {
    const parsed = new Date(displayValue);
    if (!isNaN(parsed.getTime())) {
      return Utilities.formatDate(parsed, timeZone, 'yyyy-MM-dd');
    }
  }
  return Utilities.formatDate(new Date(), timeZone, 'yyyy-MM-dd');
}

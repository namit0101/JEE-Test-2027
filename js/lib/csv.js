// CSV export (opens directly in Excel). Protects against spreadsheet formula injection.

function cell(value) {
  if (value === null || value === undefined) return '';
  let s = typeof value === 'object' ? JSON.stringify(value) : String(value);
  // A text cell starting with = + - @ or a tab/CR could run as a formula in Excel.
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
  if (/[",\r\n]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
  return s;
}

/** columns: [{ key, label }] or key strings; key may be a function(row). */
export function toCSV(rows, columns) {
  const cols = columns.map((c) => (typeof c === 'string' ? { key: c, label: c } : c));
  const head = cols.map((c) => cell(c.label)).join(',');
  const body = rows.map((r) => cols.map((c) => cell(typeof c.key === 'function' ? c.key(r) : r[c.key])).join(','));
  return [head, ...body].join('\r\n');
}

export function downloadCSV(filename, csvText) {
  const blob = new Blob(['\uFEFF' + csvText], { type: 'text/csv;charset=utf-8' }); // BOM so Excel reads UTF-8
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// UPI helpers: payment link + QR code.
import { CONFIG } from '../config.js';

export const UPI_ID = String(CONFIG.UPI_ID || '').trim();
export const UPI_ENABLED = /^[A-Za-z0-9._-]{2,256}@[A-Za-z][A-Za-z0-9.-]{1,63}$/.test(UPI_ID);

/** Standard UPI deep link (NPCI "upi://pay"), understood by GPay, PhonePe, Paytm, BHIM and bank apps. */
export function upiLink({ amountPaise, note }) {
  const q = new URLSearchParams({
    pa: UPI_ID,
    pn: CONFIG.UPI_PAYEE_NAME || 'JEE Main 2027 Portal',
    am: (amountPaise / 100).toFixed(2),
    cu: 'INR',
    tn: String(note || '').slice(0, 50),
  });
  return `upi://pay?${q.toString().replace(/\+/g, '%20')}`;
}

// qrcode-generator 1.4.4 (MIT), pinned by checksum so a changed copy is refused by the browser.
const QR_SRC = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';
const QR_SRI = 'sha384-8FWZA6BGMXhsfO+BLtrJK0We6gg5o1JyO8xQm6peWDEUs17ACA5ziE/NIAkl9z2k';
let qrLoading = null;
function loadQrLib() {
  if (window.qrcode) return Promise.resolve();
  qrLoading ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = QR_SRC; s.integrity = QR_SRI; s.crossOrigin = 'anonymous';
    s.onload = resolve;
    s.onerror = () => { qrLoading = null; reject(new Error('Could not load the QR code. Use the UPI ID instead.')); };
    document.head.append(s);
  });
  return qrLoading;
}

/** Returns an <svg> QR code for `text` (drawn with DOM nodes, no innerHTML). */
export async function qrSvg(text, size = 220) {
  await loadQrLib();
  const qr = window.qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount(), quiet = 4, dim = n + quiet * 2;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${dim} ${dim}`);
  svg.setAttribute('width', size); svg.setAttribute('height', size);
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'UPI payment QR code');
  const bg = document.createElementNS(NS, 'rect');
  bg.setAttribute('width', dim); bg.setAttribute('height', dim); bg.setAttribute('fill', '#fff');
  svg.append(bg);
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + quiet} ${r + quiet}h1v1h-1z`;
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', d); path.setAttribute('fill', '#0e1a2c');
  svg.append(path);
  return svg;
}

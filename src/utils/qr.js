import qrcode from 'qrcode-generator';

/** Local, keyless QR code generator returning a PNG data URL. */
export function makeQrDataUrl(text, cellSize = 5, margin = 2) {
  try {
    const qr = qrcode(0, 'M');
    qr.addData(String(text || 'GullyRadar'));
    qr.make();
    return qr.createDataURL(cellSize, margin);
  } catch {
    return '';
  }
}

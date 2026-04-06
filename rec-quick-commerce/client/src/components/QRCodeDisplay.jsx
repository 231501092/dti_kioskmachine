import { QRCodeCanvas } from 'qrcode.react';

export default function QRCodeDisplay({ value }) {
  return (
    <div className="qrWrap">
      <div className="qrBox">
        <QRCodeCanvas value={value} size={220} includeMargin />
      </div>
    </div>
  );
}


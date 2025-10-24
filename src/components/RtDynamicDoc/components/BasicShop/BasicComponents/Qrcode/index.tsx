import React, { memo } from 'react';
import QRCode from 'qrcode.react';
import { IQrcodeConfig } from './schema';

const Qrcode = memo((props: IQrcodeConfig) => {
  const { cpName, imgUrl, url, bgColor, fgColor, codeSize, imgW, imgH } = props;
  return (
    <div style={{ width: '100%', maxWidth: '220px', margin: '16px auto', textAlign: 'center' }}>
      <QRCode value={url} size={codeSize} bgColor={bgColor} fgColor={fgColor} imageSettings={{src: imgUrl[0].url, x: null, y: null, excavate: true, height: imgH, width: imgW}} />
    </div>
  );
});

export default Qrcode;

import React, { memo } from 'react';
import { ICardConfig } from './schema';

const Card = memo((props: ICardConfig) => {
  const {
    cpName,
    width,
    imgUrl,
    title,
    link,
    desc,
    titColor,
    titFontSize,
    descColor,
    descFontSize,
    bgColor,
    bgPadding,
    cardRadius,
    // isTpl
  } = props;
  const toLink = () => {
    if(window.location.pathname.indexOf('editor') > -1) {
      // 如果在编辑器环境, 禁用跳转
      return
    }
    window.location.href = link;
  }
  return (
    <div
      style={{
        width: width + 'px',
        maxWidth: '96%',
        backgroundColor: bgColor,
        padding: bgPadding + 'px',
        borderRadius: cardRadius + 'px',
        margin: '16px auto',
        boxShadow: '0 0 6px rgba(0,0,0, .1)'
      }}
      onClick={toLink}
    >
      <img src={imgUrl[0] && imgUrl[0].url} alt={title} style={{ width: '100%' }} />
      <div
        style={{
          textAlign: 'center',
          color: titColor,
          fontSize: titFontSize + 'px',
          paddingTop: '8px'
        }}
      >
        { title }
      </div>
      <div
        style={{
          textAlign: 'center',
          color: descColor,
          fontSize: descFontSize + 'px',
          paddingTop: '8px',
          wordBreak: 'break-all'
        }}
      >
        { desc }
      </div>
    </div>
  );
});

export default Card;

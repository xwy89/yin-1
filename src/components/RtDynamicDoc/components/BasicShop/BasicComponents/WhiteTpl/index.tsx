import { memo } from 'react';
import styles from './index.less';
import React from 'react';
import { IWhiteTplConfig } from './schema';
// import logo from '@/assets/white.png';

const WhiteTpl = memo((props: IWhiteTplConfig) => {
  const { cpName, bgColor, text, fontSize, color, height } = props;

  return (
    <div className={styles.whiteTpl} style={{ backgroundColor: bgColor, height, lineHeight: height + 'px' }}>
      <div className={styles.title} style={{ fontSize, color }}>
        { text }
      </div>
    </div>
  );
});

export default WhiteTpl;

import { memo } from 'react';
import React from 'react';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { history } from 'umi';
import styles from './index.less';
import { GoBackConfig } from './schema';

const WhiteTpl = memo((props: GoBackConfig) => {
  const { cpName, type, text, fontSize, color } = props;
  const handleClick = (type: 'go' | 'back') => {
    console.log(history)
    if(type === 'go') {
      history.goForward()
    }else {
      history.goBack()
    }
  }
  const isEditorPage = window.location.pathname.indexOf('editor') > -1
  return (
    <div className={styles.goBack} style={{ pointerEvents: isEditorPage ? 'none' : 'fill' }}>
      <div className={styles.title} style={{ fontSize, color }} onClick={() => handleClick(type)}>
        {
          type === 'go' ? <RightOutlined /> : <LeftOutlined />
        }
        { text }
      </div>
    </div>
  );
});

export default WhiteTpl;

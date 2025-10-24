/**
 * 🏆 Use Ant Design Table like a Pro! 更快 更好 更方便
 *
 * @param props
 */
import { useState } from 'react';
import { Tag } from 'antd';
import styles from './index.less';

const RtPageForUi = (props: any) => {
  return (
    <div className={styles.rtPageForUi}>
      <div className={styles.rtTableBox}>{props.searchForm}</div>
      <div className={styles.rtTableBox} style={{ marginTop: '20px' }}>
        <div className={styles.doBtn}>{props.actions}</div>
        <div>{props.tableItem}</div>
      </div>
    </div>
  );
};

export { RtPageForUi };

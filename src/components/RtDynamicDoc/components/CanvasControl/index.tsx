import {MouseEvent, useEffect, useState} from 'react';
import {Popover} from 'antd';
import {ExpandOutlined, InsertRowBelowOutlined} from '@ant-design/icons';
import Draggable from 'react-draggable';
import {useIntl} from 'umi';
import styles from './index.less';

interface CanvasControlProps {
  scaleNum: number;
  handleSlider: Function;
  backSize(event: MouseEvent<HTMLDivElement>): void;
}

const CanvasControl = (props: CanvasControlProps) => {
  const {scaleNum, handleSlider, backSize} = props;
  const intl = useIntl();

  const fastMenu = (
    <div className={styles.fastMenu}>
      <div className={styles.boardTit}>{intl.formatMessage({id: 'dr.quickKey'})}</div>
      <div className={styles.keyRow}>
        <span className={styles.key}>
          <code>command + c</code>
          <code>ctrl + c</code>
        </span>
        <span className={styles.text}>{intl.formatMessage({id: 'dr.copyCp'})}</span>
      </div>
      <div className={styles.keyRow}>
        <span className={styles.key}>
          <code>⌘+delete</code>
          <code>ctrl+backspace</code>
        </span>
        <span className={styles.text}>{intl.formatMessage({id: 'dr.delCp'})}</span>
      </div>
      <div className={styles.keyRow}>
        <span className={styles.key}>
          <code>command + k</code>
          <code>ctrl +k</code>
        </span>
        <span className={styles.text}>{intl.formatMessage({id: 'dr.grid'})}</span>
      </div>
      <div className={styles.keyRow}>
        <span className={styles.key}>
          <code>{intl.formatMessage({id: 'dr.menu'})}</code>
          <code>{intl.formatMessage({id: 'dr.quickOperate'})}</code>
        </span>
        <span className={styles.text}>{intl.formatMessage({id: 'dr.quickOperate'})}</span>
      </div>
    </div>
  )
  return (
    <Draggable>
      <div className={styles.sliderWrap} id="step-7">
        <span className={styles.sliderBtn} onClick={handleSlider.bind(this, 1)}
              style={scaleNum === 1.5 ? {pointerEvents: 'none'} : {display: 'initial', marginLeft: '10px'}}> + </span>
        <span>{Math.floor(scaleNum * 10) * 10}%</span>
        <span className={styles.sliderBtn}
              style={scaleNum === 0.1 ? {pointerEvents: 'none'} : {display: 'initial'}}
              onClick={handleSlider.bind(this, 0)}> - </span>
        <span className={styles.backSize}>
          <Popover placement="bottom" title={null} content={fastMenu} trigger="hover">
              <InsertRowBelowOutlined/>
          </Popover>
        </span>
        <span className={styles.backSize}> <ExpandOutlined onClick={backSize}/></span>
      </div>
    </Draggable>

  );
};

export default CanvasControl;

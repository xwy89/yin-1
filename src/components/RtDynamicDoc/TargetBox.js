import React, {useMemo, memo} from 'react';
import {useDrag} from 'react-dnd';
import schema from './components/BasicShop/schema';
import styles from './index.less';

const TargetBox = memo(props => {
  const {item, onDoubleClick} = props;
  const itemData = {
    type: item.type,
    config: schema[item.type].config,
    h: item.h,
    w: item.w,
    editableEl: schema[item.type].editData,
    category: item.category,
  };
  const [{isDragging}, drag] = useDrag({
    item: itemData,
    collect: monitor => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const containerStyle = useMemo(
    () => ({
      opacity: isDragging ? 0.4 : 1,
      cursor: 'move',
      height: '92px',
    }),
    [isDragging],
  );

  return (
    <div className={styles.listWrap} onDoubleClick={() => onDoubleClick(itemData)}
         onTouchEnd={() => onDoubleClick(itemData)}>
      <div className={styles.module} style={{...containerStyle}} ref={drag}>
        <div style={{
          padding: '20px 30px 10px 30px',
          height: '52px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          overflow: 'hidden',
        }}>
          {props.children}
        </div>
        <div style={{
          height: '30px',
          lineHeight: '30px',
          textAlign: 'center',
          color: '#000',
        }}>
          {props.item.displayName}
        </div>
      </div>
    </div>
  );
});

export default TargetBox;

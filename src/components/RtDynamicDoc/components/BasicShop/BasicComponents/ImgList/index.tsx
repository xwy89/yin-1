import React, { memo, PropsWithChildren, useMemo, useState, useEffect } from 'react';
import styles from './index.less';
import { IImgListConfig } from './schema';

const ImgList = memo((props: PropsWithChildren<IImgListConfig>) => {
  const {
    cpName,
    gap,
    imgList,
    round,
    sourcedata
  } = props;

  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    if(sourcedata.type == '1') {
      fetch(sourcedata.data).then(res => res.json()).then(res => {
        if(res.result && res.result.length) {
          setData(res.result)
        }
      }).catch(err => {
        console.error(err)
      })
    }else {
      const _data = JSON.parse(sourcedata.data || '[]');
      setData(_data)
    }
  }, [sourcedata])

  const contentRender = useMemo(() => {
    if(data.length){
      return data.map((item, i) => {
        return (
          <div className={styles.imgList__item__pic} key={+i} style={{borderRadius: round + 'px'}}>
            <a href={item.link} title={item.title}><img src={item.imgUrl} alt="" /></a>
          </div>
        );
      });
    }else {
      return imgList.map((item, i) => {
        return (
          <div
            className={styles.imgList__item__pic} key={+i}
            style={{borderRadius: round + 'px', marginBottom: gap + 'px'}}
          >
            <a href={item.link}><img src={item.imgUrl.length > 0 ? item.imgUrl[0].url : ''} alt="" /></a>
          </div>
        );
      });
    }
  }, [data])
  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <div className={styles.imgList}>
        { contentRender }
      </div>
    </div>
  );
});

export default ImgList;

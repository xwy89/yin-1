import React, { memo } from 'react';
import { ITabConfig } from './schema';
import classnames from 'classnames';
import styles from './index.less';

const NavCp = memo((props: ITabConfig) => {
  const { bgColor, height, index, activeColor, color, fontSize, imgSize, sourceData } = props;
  const toLink = (url:string) => {
    if(window.location.href.indexOf('editor') < 0) {
      window.location.href = url;
    }
  }
  return (
    <footer
      className={styles.navWrap}
      style={{
        backgroundColor: bgColor,
        fontSize,
        height
      }}
    >
      {
        !!sourceData.length &&
        sourceData.map((item, i) => {
          return <div
                  className={classnames(styles.navItem, i === index ? styles.selected : '')}
                  key={i}
                  style={{color: i === index ? activeColor : color}}
                  onClick={() => toLink(item.link)}
                 >
                  { !!item.imgUrl[0] && !!item.imgUrl[0].url && <span className={styles.icon} style={{width: imgSize + 'px', height: imgSize + 'px'}}><img src={item.imgUrl[0].url} /></span>}
                  { !!item.title && <span className={styles.name}>{ item.title }</span> }
                </div>
        })
      }
    </footer>
  );
});

export default NavCp;

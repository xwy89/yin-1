import React, { memo, PropsWithChildren, useEffect, useMemo } from 'react';
import { Carousel } from 'zarm';
import styles from './index.less';
import { ICarouselConfig } from './schema';

const XCarousel = memo((props: PropsWithChildren<ICarouselConfig>) => {
  const {
    cpName,
    direction,
    swipeable,
    autoPlay,
    imgList,
    dotColor,
    round,
    fullFrame,
    translate = [0, 0],
    sourcedata
  } = props;

  const cid = useMemo(() => {
    return `dr-${Date.now()}`
  }, [])

  const handleClick = (url: string) => {
    if(window.location.pathname.indexOf('editor') > -1) {
      // 如果在编辑器环境, 禁用跳转
      return
    }
    window.location.href = url;
  }

  useEffect(() => {
    const dotDom = document.querySelector(`.${cid} .za-carousel__pagination__item--active`);
    if(dotDom) {
      dotDom.style.backgroundColor = dotColor;
    }
  }, [])

  const contentRender = () => {
    const _data = JSON.parse((sourcedata && sourcedata.data) || '[]');
    if(_data.length){
      return _data.map((item, i) => {
        return (
          <div className={styles.carousel__item__pic} key={+i} style={{borderRadius: round + 'px'}}>
            <a style={{height: '100%'}} href={item.link} title={item.title}>
              <img src={item.imgUrl} style={{height: fullFrame ? '100%' : 'auto'}} alt="" />
            </a>
          </div>
        );
      });
    }else {
      return imgList.map((item, i) => {
        return (
          <div className={styles.carousel__item__pic} key={+i} style={{borderRadius: round + 'px'}} onClick={() => handleClick(item.link)}>
            <a style={{height: '100%'}}>
              <img src={item.imgUrl.length > 0 ? item.imgUrl[0].url : ''} style={{height: fullFrame ? '100%' : 'auto'}} alt="" />
            </a>
          </div>
        );
      });
    }

  };
  return (
    <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
      <div style={{height: '100%', transform: 'translate3d(0,0,0)', overflow: 'hidden'}}>
          <Carousel
            className={cid}
            onChange={index => {
              const dotDoms = document.querySelectorAll(`.${cid} .za-carousel__pagination__item`);
              dotDoms.forEach((item, i) => {
                item.style.opacity = .5;
                if(index === i) {
                  item.style.backgroundColor = dotColor;
                  item.style.opacity = 1;
                }
              })
            }}
            direction={direction}
            swipeable={swipeable}
            autoPlay={autoPlay}
            loop
          >
            {contentRender()}
          </Carousel>
        </div>
    </div>
  );
});

export default XCarousel;

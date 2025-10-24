import React, {memo} from 'react';
import * as Icon from '@ant-design/icons';
import {AntdIconProps} from '@ant-design/icons/lib/components/AntdIcon';
import {AntdIconType} from './icon';
import {IIconConfig} from './schema';

const XIcon = memo((props: IIconConfig) => {
  const {cpName, color, size, link, text, fontSize, fontColor, type, spin, imgUrl} = props;

  const MyIcon: React.ForwardRefExoticComponent<Pick<AntdIconProps, AntdIconType> &
    React.RefAttributes<HTMLSpanElement>> = Icon[type];

  const handleClick = () => {
    if (!link || window.location.href.indexOf('/editor') > -1) return
    window.location.href = link;
  }

  return (
    <div style={{
      display: 'flex',
      width: '100%',
      height: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column'
    }}
         onClick={handleClick}
    >
      {
        !!imgUrl && !!imgUrl.length ?
          <img src={imgUrl[0].url} alt="" style={{width: size + 'px'}}/>
          :
          <MyIcon twoToneColor={color} style={{fontSize: size}} spin={spin}/>
      }
      <div style={{fontSize, color: fontColor, paddingTop: '6px'}}> {text} </div>
    </div>
  );
});

export default XIcon;

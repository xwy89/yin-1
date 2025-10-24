import styles from './index.less';
import React, { memo, useState } from 'react';
import { MenuOutlined } from '@ant-design/icons';
import ReactDOM from 'react-dom';
import { IHeaderConfig } from './schema';

interface MenuProps {
  visible: boolean;
  top: number;
  list?: any;
  bgColor?: string;
}

const MenuCp = memo((props:MenuProps) => {
  const { visible, list, bgColor, top } = props;
  return ReactDOM.createPortal(
    <div className={styles.menuWrap} style={{display: visible ? 'block' : 'none', backgroundColor: bgColor, top: (top + 6) + 'px'}}>
      {
        list.map((item:any, i:number) => {
          return <a className={styles.menuItem} href={item.link} key={i}>{ item.title }</a>
        })
      }
    </div>,
    (document as any).querySelector('.react-grid-layout').parentNode,
  )
})

const Header = memo((props: IHeaderConfig) => {
  const { cpName, bgColor, logo, logoText, fontSize, color, showMenuBtn, menuList, menuColor, menuBgColor, height } = props;
  const [showMenu, setShowMenu] = useState(false);
  const toggleMenu = () => {
    setShowMenu(!showMenu)
  }
  return (
    <header className={styles.header} style={{ backgroundColor: bgColor, height: height + 'px' }}>
      <div className={styles.logo}>
        <img src={logo && logo[0] && logo[0].url} alt={logoText} />
      </div>
      <div className={styles.title} style={{ fontSize, color }}>
        {logoText}
      </div>
      {
        showMenuBtn &&
        <>
          <div className={styles.menuIconWrap} onClick={toggleMenu} style={{color: menuColor, borderColor: menuColor}}>
            <MenuOutlined />
          </div>
          <MenuCp visible={showMenu} list={menuList || []} bgColor={menuBgColor} top={height} />
        </>
      }

    </header>
  );
});

export default Header;

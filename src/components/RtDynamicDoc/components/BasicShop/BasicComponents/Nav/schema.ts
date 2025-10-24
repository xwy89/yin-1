import {
  IColorConfigType,
  IDataListConfigType,
  IMutiTextConfigType,
  INumberConfigType,
  TColorDefaultType,
  TDataListDefaultType,
  TNumberDefaultType,
} from '@/core/FormComponents/types';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';

export type TTabEditData = Array<
  IMutiTextConfigType | IColorConfigType | INumberConfigType | IDataListConfigType
>;
export interface ITabConfig extends ICommonBaseType {
  height: TNumberDefaultType;
  index: TNumberDefaultType;
  color: TColorDefaultType;
  activeColor: TColorDefaultType;
  fontSize: TNumberDefaultType;
  imgSize: TNumberDefaultType;
  sourceData: TDataListDefaultType;
  bgColor: TColorDefaultType;
}

export interface ITabSchema {
  editData: TTabEditData;
  config: ITabConfig;
}

const NavCp: ITabSchema = {
  editData: [
    ...baseConfig,
    {
      key: 'height',
      name: '导航高度',
      type: 'Number',
    },
    {
      key: 'index',
      name: '当前激活索引',
      type: 'Number',
    },
    {
      key: 'activeColor',
      name: '激活颜色',
      type: 'Color',
    },
    {
      key: 'color',
      name: '文字颜色',
      type: 'Color',
    },
    {
      key: 'fontSize',
      name: '文字大小',
      type: 'Number',
    },
    {
      key: 'imgSize',
      name: '图片大小',
      type: 'Number',
    },
    {
      key: 'sourceData',
      name: '导航配置',
      type: 'DataList',
      cropRate: 1
    },
    {
      key: 'bgColor',
      name: '背景颜色',
      type: 'Color',
    },
  ],
  config: {
    ...baseDefault,
    cpName: 'Nav',
    height: 60,
    index: 0,
    color: 'rgba(153,153,153,1)',
    activeColor: 'rgba(0,102,204,1)',
    fontSize: 16,
    imgSize: 24,
    sourceData: [
      {
        id: '1',
        title: '首页',
        link: 'xxxxx',
        imgUrl: [
          {
            uid: '001',
            name: 'image.png',
            status: 'done',
            url: `http://h5.dooring.cn/uploads/avatar_01_176dd7ab045.png`,
          },
        ],
      },
      {
        id: '2',
        title: '制作',
        link: 'xxxxx',
        imgUrl: [
          {
            uid: '002',
            name: 'image.png',
            status: 'done',
            url: `http://h5.dooring.cn/uploads/05-%E5%9B%BE%E6%A0%87_176dd7c016f.png`,
          },
        ],
      },
      {
        id: '3',
        title: '发现',
        link: 'xxxxx',
        imgUrl: [
          {
            uid: '003',
            name: 'image.png',
            status: 'done',
            url: `http://h5.dooring.cn/uploads/RichText@2x_176dd7bc338.png`,
          },
        ],
      },
      {
        id: '4',
        title: '我的',
        link: 'xxxxx',
        imgUrl: [
          {
            uid: '004',
            name: 'image.png',
            status: 'done',
            url: `http://h5.dooring.cn/uploads/avatar_08_176dd7c6cff.png`,
          },
        ],
      },
    ],
    bgColor: 'rgba(245,244,244,1)'
  },
};

export default NavCp;

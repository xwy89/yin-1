import {
  IDataListConfigType,
  IRadioConfigType,
  ISwitchConfigType,
  INumberConfigType,
  TDataListDefaultType,
  TRadioDefaultType,
  TSwitchDefaultType,
  TNumberDefaultType,
  IPosConfigType,
  TPosDefaultType,
  IColorConfigType,
  TColorDefaultType,
} from '@/core/FormComponents/types';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';

export type CarouselDirectionKeyType = 'down' | 'left';

export type CarouselEffectKeyType = 'fade' | 'scrollx';

export type TCarouselEditData = Array<
  IRadioConfigType<CarouselDirectionKeyType> | ISwitchConfigType | IDataListConfigType | INumberConfigType | IPosConfigType | IColorConfigType
>;
export interface ICarouselConfig extends ICommonBaseType {
  // translate: TPosDefaultType;
  direction: TRadioDefaultType<CarouselDirectionKeyType>;
  swipeable: TSwitchDefaultType;
  dotColor: TColorDefaultType;
  autoPlay: TSwitchDefaultType;
  fullFrame: TSwitchDefaultType;
  imgList: TDataListDefaultType;
  round: TNumberDefaultType;
  sourcedata: any;
}

export interface ICarouselSchema {
  editData: TCarouselEditData;
  config: ICarouselConfig;
}

const Carousel: ICarouselSchema = {
  editData: [
    ...baseConfig,
    // {
    //   key: 'translate',
    //   name: '偏移',
    //   type: 'Pos'
    // },
    {
      key: 'direction',
      name: '方向',
      type: 'Radio',
      range: [
        {
          key: 'down',
          text: '从上到下',
        },
        {
          key: 'left',
          text: '从左到右',
        },
      ],
    },
    {
      key: 'dotColor',
      name: '指示点颜色',
      type: 'Color'
    },
    {
      key: 'swipeable',
      name: '是否可拖拽',
      type: 'Switch',
    },
    {
      key: 'round',
      name: '圆角',
      type: 'Number',
    },
    {
      key: 'autoPlay',
      name: '是否自动播放',
      type: 'Switch',
    },
    {
      key: 'fullFrame',
      name: '宽高适配容器',
      type: 'Switch',
    },
    {
      key: 'imgList',
      name: '图片列表',
      type: 'DataList'
    },
    {
      key: 'sourcedata',
      name: '数据源',
      type: 'DataSelect'
    },
  ],
  config: {
    ...baseDefault,
    cpName: 'Carousel',
    // translate: [0, 0],
    direction: 'left',
    dotColor: 'rgba(255,255,255,1)',
    swipeable: false,
    round: 0,
    autoPlay: false,
    fullFrame: false,
    imgList: [
      {
        id: '1',
        title: '趣谈小课1',
        desc: '致力于打造优质小课程',
        link: 'xxxxx',
        imgUrl: [
          {
            uid: '001',
            name: 'image.png',
            status: 'done',
            url: `http://h5.dooring.cn/uploads/1_1740bd7c3dc.png`
          },
        ],
      },
      {
        id: '2',
        title: '趣谈小课1',
        desc: '致力于打造优质小课程',
        link: 'xxxxx',
        imgUrl: [
          {
            uid: '001',
            name: 'image.png',
            status: 'done',
            url: `http://h5.dooring.cn/uploads/2_1740bd8d525.png`,
          },
        ],
      },
    ],
    sourcedata: {field: 'none'},
  },
};
export default Carousel;

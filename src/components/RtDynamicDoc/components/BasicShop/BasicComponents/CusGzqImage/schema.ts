import {
  INumberConfigType,
  IUploadConfigType,
  TNumberDefaultType,
  TUploadDefaultType,
  IColorConfigType,
  ISelectConfigType,
  TSelectDefaultType,
  IPosConfigType,
  ITextConfigType,
  IInteractionConfigType,
  TInteractionDefaultType,
  ISwitchConfigType,
  TSwitchDefaultType,
} from '../../../FormComponents/types';
import {TAnimateSelectKeyType, animateSchema} from '../animateSchema';
import {ICommonBaseType, baseConfig, baseDefault} from '../../common';

export type TTextSelectKeyType = 'left' | 'right' | 'center';
export type TTextWeightSelectKeyType = '300' | '400' | '500' | '600';

export type TCusGzqImageEditData = Array<| IUploadConfigType
  | INumberConfigType
  | IPosConfigType
  | ISelectConfigType<TTextSelectKeyType | TTextWeightSelectKeyType | TAnimateSelectKeyType>
  | IColorConfigType
  | ITextConfigType
  | IInteractionConfigType
  | ISwitchConfigType>;

export interface ICusGzqImageConfig extends ICommonBaseType {
  imgUrl: TUploadDefaultType;
  round: TNumberDefaultType;
  fullFrame: TSwitchDefaultType;
  viewImage: TSwitchDefaultType;
  animation: TSelectDefaultType<TAnimateSelectKeyType>;
  animationTurn: TNumberDefaultType;
  delay: TNumberDefaultType;
  interaction: TInteractionDefaultType;
}

export interface ICusGzqImageSchema {
  editData: TCusGzqImageEditData;
  config: ICusGzqImageConfig;
}

const CusGzqImage: ICusGzqImageSchema = {
  editData: [
    ...baseConfig,
    {
      key: 'round',
      name: '圆角',
      type: 'Number',
    },
    {
      key: 'viewImage',
      name: '查看大图',
      type: 'Switch',
    },
    {
      key: 'fullFrame',
      name: '宽高铺满容器',
      type: 'Switch',
    },
    {
      key: 'interaction',
      name: '交互',
      type: 'InteractionData',
    },
    ...animateSchema.editData,
  ],
  config: {
    ...baseDefault,
    cpName: 'CusGzqImage',
    imgUrl: [
      {
        uid: '001',
        name: 'image.png',
        status: 'done',
        url: `https://www.yqage.com/cdn/img/image%402x.png`,
      },
    ],
    round: 0,
    viewImage: false,
    fullFrame: false,
    ...animateSchema.default,
    interaction: {
      type: '',
      title: '',
      params: '',
      content: '',
      height: 200,
      width: 200,
      okText: '',
      cancelText: '',
      onOk: '',
      btnColor: 'rgba(20,54,226,100)',
    },
  },
};

export default CusGzqImage;

import {
  IColorConfigType,
  INumberConfigType,
  ISelectConfigType,
  ITextConfigType,
  TColorDefaultType,
  TNumberDefaultType,
  TSelectDefaultType,
  TTextDefaultType,
  IInteractionConfigType,
  TInteractionDefaultType,
  IUploadConfigType,
  TUploadDefaultType,
} from '@/core/FormComponents/types';
import { TAnimateSelectKeyType } from '../XButton/schema';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';

export type TTextSelectKeyType = 'left' | 'right' | 'center';
export type TTextEditData = Array<
  ITextConfigType |
  IColorConfigType |
  INumberConfigType |
  ISelectConfigType<TTextSelectKeyType | TTextWeightSelectKeyType | TAnimateSelectKeyType> |
  IInteractionConfigType
>;
export type TTextWeightSelectKeyType = '300' | '400' | '500' | '600';

export interface ITextConfig extends ICommonBaseType {
  width: TNumberDefaultType;
  height: TNumberDefaultType;
  text: TTextDefaultType;
  color: TColorDefaultType;
  fontSize: TNumberDefaultType;
  align: TSelectDefaultType<TTextSelectKeyType>;
  fontWeight: TSelectDefaultType<TTextWeightSelectKeyType>;
  imgUrl: TUploadDefaultType;
  bgColor: TColorDefaultType;
  shadowWidth: TNumberDefaultType;
  radius: TNumberDefaultType;
  bottom: TNumberDefaultType;
  animation: TSelectDefaultType<TAnimateSelectKeyType>;
  animationTurn: TNumberDefaultType;
  interaction: TInteractionDefaultType;
}

export interface ITextSchema {
  editData: TTextEditData;
  config: ITextConfig;
}
const Text: ITextSchema = {
  editData: [
    ...baseConfig,
    {
      key: 'width',
      name: '宽度',
      type: 'Number',
    },
    {
      key: 'height',
      name: '高度',
      type: 'Number',
    },
    {
      key: 'text',
      name: '文字',
      type: 'Text',
    },
    {
      key: 'color',
      name: '标题颜色',
      type: 'Color',
    },
    {
      key: 'fontSize',
      name: '字体大小',
      type: 'Number',
    },
    {
      key: 'align',
      name: '对齐方式',
      type: 'Select',
      range: [
        {
          key: 'left',
          text: '左对齐',
        },
        {
          key: 'center',
          text: '居中对齐',
        },
        {
          key: 'right',
          text: '右对齐',
        },
      ],
    },
    {
      key: 'fontWeight',
      name: '文字粗细',
      type: 'Select',
      range: [
        {
          key: '300',
          text: '300 x 300',
        },
        {
          key: '400',
          text: '400 x 400',
        },
        {
          key: '500',
          text: '500 x 500',
        },
        {
          key: '600',
          text: '600 x 600',
        },
      ],
    },
    {
      key: 'radius',
      name: '背景圆角',
      type: 'Number',
    },
    {
      key: 'imgUrl',
      name: '背景图片',
      type: 'Upload',
      isCrop: false,
    },
    {
      key: 'bgColor',
      name: '背景颜色',
      type: 'Color',
    },
    {
      key: 'shadowWidth',
      name: '阴影大小',
      type: 'Number',
    },
    {
      key: 'bottom',
      name: '底部距离',
      type: 'Number',
    },
    {
      key: 'animation',
      name: '动画',
      type: 'Select',
      range: [
        {
          key: 'none',
          text: '无动画',
        },
        {
          key: 'scale',
          text: '缩放',
        },
        {
          key: 'bounce',
          text: '弹跳',
        },
        {
          key: 'rubberBand',
          text: '拉伸'
        },
        {
          key: 'fadeInDown',
          text: '向下渐显'
        },
        {
          key: 'fadeInLeft',
          text: '向右渐显'
        },
        {
          key: 'fadeInRight',
          text: '向左渐显'
        },
        {
          key: 'fadeInUp',
          text: '向上渐显'
        },
        {
          key: 'flipInX',
          text: 'X轴翻转'
        },
        {
          key: 'flipInY',
          text: 'Y轴翻转'
        },
        {
          key: 'hinge',
          text: '悬挂掉落'
        },
        {
          key: 'zoomIn',
          text: '放大进入'
        }
      ],
    },
    {
      key: "animationTurn",
      name: "动画次数",
      type: "Number"
    },
    {
      key: "interaction",
      name: "交互",
      type: "InteractionData"
    }
  ],
  config: {
    ...baseDefault,
    cpName: 'Fix',
    width: 52,
    height: 52,
    text: '固定',
    color: 'rgba(255,255,255,1)',
    fontSize: 14,
    fontWeight: '400',
    align: 'center',
    imgUrl: [
      {
        uid: '001',
        name: 'image.png',
        status: 'done',
        url: ``,
      },
    ],
    bgColor: 'rgba(47,84,235,1)',
    shadowWidth: 0,
    radius: 50,
    bottom: 100,
    animation: "none",
    animationTurn: 1,
    interaction: {
      type: "link",
      title: "",
      params: "",
      content: "",
      height: 300,
      width: 300,
      okText: "",
      cancelText: "",
      onOk: "",
      btnColor: "rgba(20,54,226,100)"
    }
  },
};
export default Text;

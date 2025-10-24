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
  TInteractionDefaultType
} from '@/core/FormComponents/types';
import { TAnimateSelectKeyType, animateSchema } from '../animateSchema';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';

export type TTextSelectKeyType = 'left' | 'right' | 'center' | 'justify';
export type TTextEditData = Array<
  ITextConfigType |
  IColorConfigType |
  INumberConfigType |
  ISelectConfigType<TTextSelectKeyType | TTextWeightSelectKeyType | TAnimateSelectKeyType> |
  IInteractionConfigType
>;
export type TTextWeightSelectKeyType = 'h1' | 'h2' | 'h3';

export interface ITextConfig extends ICommonBaseType {
  text: TTextDefaultType;
  color: TColorDefaultType;
  fontSize: TNumberDefaultType;
  align: TSelectDefaultType<TTextSelectKeyType>;
  size: TSelectDefaultType<TTextWeightSelectKeyType>;
  bgColor: TColorDefaultType;
  padding: TNumberDefaultType;
  radius: TNumberDefaultType;
  animation: TSelectDefaultType<TAnimateSelectKeyType>;
  animationTurn: TNumberDefaultType;
  delay: TNumberDefaultType;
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
      key: 'text',
      name: '标题',
      type: 'Text',
    },
    {
      key: 'size',
      name: '标题大小',
      type: 'Select',
      range: [
        {
          key: 'h1',
          text: '大标题H1',
        },
        {
          key: 'h2',
          text: '中标题H2',
        },
        {
          key: 'h3',
          text: '小标题H3',
        },
      ],
    },
    {
      key: 'color',
      name: '标题颜色',
      type: 'Color',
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
        {
          key: 'justify',
          text: '两端对齐'
        }
      ],
    },
    {
      key: 'bgColor',
      name: '背景颜色',
      type: 'Color',
    },
    {
      key: 'padding',
      name: '填充间距',
      type: 'Number',
    },
    {
      key: 'radius',
      name: '背景圆角',
      type: 'Number',
    },
    ...animateSchema.editData,
    {
      key: "interaction",
      name: "交互",
      type: "InteractionData"
    }
  ],
  config: {
    ...baseDefault,
    cpName: 'Title',
    text: '我是标题',
    color: 'rgba(60,60,60,1)',
    size: 'h1',
    align: 'center',
    bgColor: 'rgba(255,255,255,0)',
    padding: 0,
    radius: 0,
    ...animateSchema.default,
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

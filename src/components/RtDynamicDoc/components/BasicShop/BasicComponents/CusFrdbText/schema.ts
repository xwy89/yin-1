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
} from '../../../FormComponents/types';
import {TAnimateSelectKeyType, animateSchema} from '../animateSchema';
import {ICommonBaseType, baseConfig, baseDefault} from '../../common';

export type TCusFrdbTextSelectKeyType = 'left' | 'right' | 'center' | 'justify';
export type TCusFrdbTextStyleSelectKeyType = 'line-through' | 'underline' | 'overline' | 'none';
export type TCusFrdbTextEditData = Array<ITextConfigType |
  IColorConfigType |
  INumberConfigType |
  ISelectConfigType<TCusFrdbTextSelectKeyType | TCusFrdbTextWeightSelectKeyType | TAnimateSelectKeyType | TCusFrdbTextStyleSelectKeyType> |
  IInteractionConfigType>;
export type TCusFrdbTextWeightSelectKeyType = '300' | '400' | '500' | '600';

export interface ICusFrdbTextConfig extends ICommonBaseType {
  text: TTextDefaultType;
  color: TColorDefaultType;
  fontSize: TNumberDefaultType;
  align: TSelectDefaultType<TCusFrdbTextSelectKeyType>;
  lineHeight: TNumberDefaultType;
  fontWeight: TSelectDefaultType<TCusFrdbTextWeightSelectKeyType>;
  fontStyle: TSelectDefaultType<TCusFrdbTextStyleSelectKeyType>;
  bgColor: TColorDefaultType;
  padding: TNumberDefaultType;
  radius: TNumberDefaultType;
  animation: TSelectDefaultType<TAnimateSelectKeyType>;
  animationTurn: TNumberDefaultType;
  delay: TNumberDefaultType;
  interaction: TInteractionDefaultType;
}

export interface ICusFrdbTextSchema {
  editData: TCusFrdbTextEditData;
  config: ICusFrdbTextConfig;
}

const CusFrdbText: ICusFrdbTextSchema = {
  editData: [
    ...baseConfig,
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
        {
          key: 'justify',
          text: '两端对齐'
        }
      ],
    },
    {
      key: 'lineHeight',
      name: '行高',
      type: 'Number',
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
      key: 'fontStyle',
      name: '文字样式',
      type: 'Select',
      range: [
        {
          key: 'line-through',
          text: '删除线',
        },
        {
          key: 'underline',
          text: '下划线',
        },
        {
          key: 'overline',
          text: '上划线',
        },
        {
          key: 'none',
          text: '无',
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
    cpName: 'CusFrdbText',
    text: '法定代表人',
    color: 'rgba(60,60,60,1)',
    fontSize: 18,
    fontWeight: '400',
    align: 'center',
    lineHeight: 2,
    fontStyle: 'none',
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
export default CusFrdbText;

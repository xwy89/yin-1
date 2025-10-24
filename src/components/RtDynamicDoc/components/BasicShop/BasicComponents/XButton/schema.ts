import {
  IColorConfigType,
  INumberConfigType,
  ITextConfigType,
  TColorDefaultType,
  TNumberDefaultType,
  TTextDefaultType,
  TSelectDefaultType,
  ISelectConfigType,
  IInteractionConfigType,
  TInteractionDefaultType,
  IPosConfigType,
  TPosDefaultType,
} from '@/core/FormComponents/types';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';
import { TAnimateSelectKeyType, animateSchema } from '../animateSchema';

export type TButtonEditData = Array<
  ITextConfigType |
  IColorConfigType |
  INumberConfigType |
  IInteractionConfigType |
  ISelectConfigType<TAnimateSelectKeyType> |
  IPosConfigType
>;

export interface IButtonConfig extends ICommonBaseType {
  round: TNumberDefaultType;
  text: TTextDefaultType;
  bgColor: TColorDefaultType;
  color: TColorDefaultType;
  fontSize: TNumberDefaultType;
  width: TNumberDefaultType;
  marginTop: TNumberDefaultType;
  animation: TSelectDefaultType<TAnimateSelectKeyType>;
  animationTurn: TNumberDefaultType;
  delay: TNumberDefaultType;
  interaction: TInteractionDefaultType;
  padding: TPosDefaultType;
}

export interface IButtonSchema {
  editData: TButtonEditData;
  config: IButtonConfig;
}
const Button: IButtonSchema = {
  editData: [
    ...baseConfig,
    {
      "key": "text",
      "name": "按钮文字",
      "type": "Text"
    },
    {
      "key": "bgColor",
      "name": "背景色",
      "type": "Color"
    },
    {
      "key": "width",
      "name": "宽度",
      "type": "Number"
    },
    {
      "key": "marginTop",
      "name": "上外边距",
      "type": "Number"
    },
    {
      "key": "padding",
      "name": "内边距",
      "type": "Pos",
      "placeObj": {
        "text": '纵表示上下内边距,横表示左右内边距'
      },
    },
    {
      "key": "round",
      "name": "圆角",
      "type": "Number"
    },
    {
      "key": "color",
      "name": "文字颜色",
      "type": "Color"
    },
    {
      "key": "fontSize",
      "name": "文字大小",
      "type": "Number"
    },
    ...animateSchema.editData,
    {
      "key": "interaction",
      "name": "交互",
      "type": "InteractionData"
    }
  ],
  config: {
    ...baseDefault,
    cpName: 'XButton',
    bgColor: "rgba(22,40,212,1)",
    width: 190,
    marginTop: 0,
    padding: [4, 20],
    round: 16,
    text: "按钮",
    fontSize: 15,
    color: "rgba(255,255,255,1)",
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
export default Button;

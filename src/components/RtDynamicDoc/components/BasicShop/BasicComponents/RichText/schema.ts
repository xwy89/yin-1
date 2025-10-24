import {
  IColorConfigType,
  INumberConfigType,
  ITextConfigType,
  TColorDefaultType,
  TNumberDefaultType,
  TTextDefaultType,
  IRichTextConfigType,
  TRichTextDefaultType
} from '@/core/FormComponents/types';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';

export type TButtonEditData = Array<
  ITextConfigType | IColorConfigType | INumberConfigType | IRichTextConfigType
>;

export interface IButtonConfig extends ICommonBaseType {
  round: TNumberDefaultType;
  borderWidth: TNumberDefaultType;
  padding: TNumberDefaultType;
  borderColor: TColorDefaultType;
  bgColor: TColorDefaultType;
  content: TRichTextDefaultType;
}

export interface IButtonSchema {
  editData: TButtonEditData;
  config: IButtonConfig;
}
const Button: IButtonSchema = {
  editData: [
    ...baseConfig,
    {
      "key": "round",
      "name": "边框圆角",
      "type": "Number"
    },
    {
      "key": "borderWidth",
      "name": "边框宽度",
      "type": "Number"
    },
    {
      "key": "borderColor",
      "name": "边框颜色",
      "type": "Color"
    },
    {
      "key": "padding",
      "name": "内边距",
      "type": "Number"
    },
    {
      "key": "bgColor",
      "name": "背景色",
      "type": "Color"
    },
    {
      "key": "content",
      "name": "内容",
      "type": "RichText"
    },
  ],
  config: {
    ...baseDefault,
    cpName: 'RichText',
    "round": 0,
    "borderWidth": 0,
    "borderColor": "rgba(255,255,255,1)",
    "padding": 0,
    "bgColor": "rgba(255,255,255,1)",
    "content": ""
  },
};
export default Button;

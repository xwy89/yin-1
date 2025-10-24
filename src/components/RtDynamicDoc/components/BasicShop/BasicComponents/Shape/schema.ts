import {
  INumberConfigType,
  TNumberDefaultType,
  IColorConfigType,
  TColorDefaultType,
  ISelectConfigType,
  TSelectDefaultType,
} from '@/core/FormComponents/types';
import { TAnimateSelectKeyType, animateSchema } from '../animateSchema';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';

export type TShapeSelectKeyType = 'rect' | 'circle' | 'triangle' | 'line';
export type TStrokeStyleSelectKeyType = 'solid' | 'dashed' | 'dotted';

export type TImageEditData = Array<ISelectConfigType<TShapeSelectKeyType | TAnimateSelectKeyType | TStrokeStyleSelectKeyType>
  | IColorConfigType
  | INumberConfigType
>;

export interface IImageConfig extends ICommonBaseType {
  shape: TSelectDefaultType<TShapeSelectKeyType>;
  fill: TColorDefaultType;
  stroke: TColorDefaultType;
  strokeWidth: TNumberDefaultType;
  strokeType: TSelectDefaultType<TStrokeStyleSelectKeyType>;
  width: TNumberDefaultType;
  round: TNumberDefaultType;
  animation: TSelectDefaultType<TAnimateSelectKeyType>;
  animationTurn: TNumberDefaultType;
  delay: TNumberDefaultType;
}

export interface IImageSchema {
  editData: TImageEditData;
  config: IImageConfig;
}

const Image: IImageSchema = {
  editData: [
    ...baseConfig,
    {
      key: 'shape',
      name: '形状',
      type: 'Select',
      range: [
        {
          key: 'rect',
          text: '矩形',
        },
        {
          key: 'circle',
          text: '圆形',
        },
        {
          key: 'triangle',
          text: '三角形',
        },
        {
          key: 'line',
          text: '线段',
        },
      ],
    },
    {
      key: 'fill',
      name: '填充',
      type: 'Color',
    },
    {
      key: 'stroke',
      name: '描边',
      type: 'Color',
    },
    {
      key: 'strokeType',
      name: '描边类型',
      type: 'Select',
      range: [
        {
          key: 'solid',
          text: '实线',
        },
        {
          key: 'dashed',
          text: '虚线',
        },
        {
          key: 'dotted',
          text: '点',
        },
      ],
    },
    {
      key: 'strokeWidth',
      name: '描边宽度',
      type: 'Number',
    },
    {
      key: 'width',
      name: '三角形宽度',
      type: 'Number',
    },
    {
      key: 'round',
      name: '圆角',
      type: 'Number',
    },
    ...animateSchema.editData
  ],
  config: {
    ...baseDefault,
    cpName: 'Shape',
    shape: 'rect',
    width: 50,
    fill: 'rgba(17,57,216,1)',
    stroke: 'rgba(17,57,216,1)',
    strokeType: 'solid',
    strokeWidth: 1,
    round: 0,
    ...animateSchema.default
  },
};

export default Image;

import {
  IColorConfigType,
  INumberConfigType,
  IRadioConfigType,
  TRadioDefaultType,
  ITextConfigType,
  TColorDefaultType,
  TNumberDefaultType,
  TTextDefaultType
} from '@/core/FormComponents/types';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';

type RadioType = 'go' | 'back';

export type GoBackEditData = Array<
  IRadioConfigType<RadioType> |
  IColorConfigType |
  INumberConfigType |
  ITextConfigType
>;
export interface GoBackConfig extends ICommonBaseType {
  type: TRadioDefaultType<RadioType>;
  text: TTextDefaultType;
  fontSize: TNumberDefaultType;
  color: TColorDefaultType;
}

export interface GoBackSchema {
  editData: GoBackEditData;
  config: GoBackConfig;
}

const GoBack: GoBackSchema = {
  editData: [
    ...baseConfig,
    {
      key: 'type',
      name: '类型',
      type: 'Radio',
      range: [
        {
          key: 'go',
          text: '前进',
        },
        {
          key: 'back',
          text: '返回',
        },
      ],
    },
    {
      key: 'text',
      name: '文字',
      type: 'Text',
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
    }
  ],
  config: {
    ...baseDefault,
    cpName: 'GoBack',
    type: 'back',
    text: '',
    fontSize: 16,
    color: 'rgba(210,210,210,1)'
  },
};

export default GoBack;

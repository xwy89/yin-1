import {
  IColorConfigType,
  IFormItemsConfigType,
  IRadioConfigType,
  INumberConfigType,
  ITextConfigType,
  TColorDefaultType,
  TFormItemsDefaultType,
  TNumberDefaultType,
  TSelectDefaultType,
  ISelectConfigType,
  TTextDefaultType,
  TRadioDefaultType,
  IInteractionConfigType,
  ISwitchConfigType,
  TSwitchDefaultType,
  TInteractionDefaultType
} from '@/core/FormComponents/types';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';

export type TTextWeightSelectKeyType = '300' | '400' | '500' | '600';
type IRadioType = 'hor' | 'ver';

export type TFormEditData = Array<
  ITextConfigType |
  INumberConfigType |
  IColorConfigType |
  ITextConfigType |
  IFormItemsConfigType |
  IRadioConfigType<IRadioType> |
  ISelectConfigType<TTextWeightSelectKeyType> |
  IInteractionConfigType |
  ISwitchConfigType
>;
export interface IFormConfig extends ICommonBaseType {
  layout: TRadioDefaultType<IRadioType>;
  title: TTextDefaultType;
  fontSize: TNumberDefaultType;
  titColor: TColorDefaultType;
  titWeight: TSelectDefaultType<TTextWeightSelectKeyType>;
  bgColor: TColorDefaultType;
  btnText: TTextDefaultType;
  btnColor: TColorDefaultType;
  btnTextColor: TColorDefaultType;
  api: TTextDefaultType;
  formControls: TFormItemsDefaultType;
  vaildExist: TSwitchDefaultType;
  showDetail: TSwitchDefaultType;
  pageId: TTextDefaultType;
  interaction: TInteractionDefaultType;
}

export interface IFormSchema {
  editData: TFormEditData;
  config: IFormConfig;
}

const Form: IFormSchema = {
  editData: [
    ...baseConfig,
    {
      key: 'layout',
      name: '布局',
      type: 'Radio',
      range: [
        {
          key: 'hor',
          text: '水平排列',
        },
        {
          key: 'ver',
          text: '垂直排列',
        },
      ],
    },
    {
      key: 'title',
      name: '标题',
      type: 'Text',
    },
    {
      key: 'fontSize',
      name: '标题大小',
      type: 'Number',
    },
    {
      key: 'titColor',
      name: '标题颜色',
      type: 'Color',
    },
    {
      key: 'titWeight',
      name: '标题粗细',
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
      key: 'bgColor',
      name: '背景色',
      type: 'Color',
    },
    {
      key: 'btnText',
      name: '提交按钮文本',
      type: 'Text',
    },
    {
      key: 'btnColor',
      name: '按钮颜色',
      type: 'Color',
    },
    {
      key: 'btnTextColor',
      name: '按钮文本颜色',
      type: 'Color',
    },
    {
      key: 'api',
      name: '表单Api地址',
      type: 'Text',
    },
    {
      key: 'formControls',
      name: '表单控件',
      type: 'FormItems',
    },
    {
      key: 'vaildExist',
      name: '开启登录验证',
      type: 'Switch',
    },
    {
      key: 'showDetail',
      name: '跳转详情页',
      type: 'Switch',
    },
    {
      key: 'pageId',
      name: '数据源ID',
      type: 'Text',
    },
    {
      key: "interaction",
      name: "提交后交互",
      type: "InteractionData"
    }
  ],
  config: {
    ...baseDefault,
    cpName: 'Form',
    layout: 'hor',
    title: '表单定制组件',
    fontSize: 18,
    titColor: 'rgba(60,60,60,1)',
    titWeight: '400',
    bgColor: 'rgba(255,255,255,1)',
    btnText: '提交',
    btnColor: 'rgba(20,54,226,100)',
    btnTextColor: 'rgba(255,255,255,1)',
    api: '',
    formControls: [
      {
        id: '1',
        type: 'Text',
        label: '姓名',
        placeholder: '请输入姓名',
        isRequire: false,
      },
      {
        id: '2',
        type: 'Number',
        label: '年龄',
        placeholder: ' 请输入年龄',
        isRequire: false,
      },
      {
        id: '4',
        type: 'MySelect',
        label: '爱好',
        options: [
          { label: '选项一', value: '1' },
          { label: '选项二', value: '2' },
          { label: '选项三', value: '3' },
        ],
        isRequire: false,
      },
    ],
    vaildExist: false,
    showDetail: false,
    pageId: '',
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
export default Form;

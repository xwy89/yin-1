import {
  IDataListConfigType,
  IRadioConfigType,
  ISwitchConfigType,
  INumberConfigType,
  TDataListDefaultType,
  // TRadioDefaultType,
  TNumberDefaultType,
  IPosConfigType,
  // TPosDefaultType,
} from '@/core/FormComponents/types';
import { ICommonBaseType, baseConfig, baseDefault } from '../../common';

export type ImgListDirectionKeyType = 'down' | 'left';

export type TImgListEditData = Array<
  IRadioConfigType<ImgListDirectionKeyType> | ISwitchConfigType | IDataListConfigType | INumberConfigType | IPosConfigType
>;
export interface IImgListConfig extends ICommonBaseType {
  gap: TNumberDefaultType;
  imgList: TDataListDefaultType;
  tplImg: string;
  round: TNumberDefaultType;
  sourcedata: any;
}

export interface IImgListSchema {
  editData: TImgListEditData;
  config: IImgListConfig;
}

const ImgList: IImgListSchema = {
  editData: [
    ...baseConfig,
    {
      key: 'gap',
      name: '图片间距',
      type: 'Number',
    },
    {
      key: 'round',
      name: '圆角',
      type: 'Number',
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
    cpName: 'ImgList',
    gap: 0,
    round: 0,
    imgList: [
      {
        id: '1',
        title: '01',
        imgUrl: [
          {
            uid: '001',
            name: 'image.png',
            status: 'done',
            url: `http://h5.dooring.cn/uploads/1_1740bd7c3dc.png`,
          },
        ],
      },
      {
        id: '2',
        title: '02',
        imgUrl: [
          {
            uid: '002',
            name: 'image.png',
            status: 'done',
            url: `http://h5.dooring.cn/uploads/2_1740bd8d525.png`,
          },
        ],
      },
      {
        id: '3',
        title: '03',
        imgUrl: [
          {
            uid: '003',
            name: 'image.png',
            status: 'done',
            url: `http://h5.dooring.cn/uploads/2_1740bd8d525.png`,
          },
        ],
      },
    ],
    sourcedata: {field: 'none'}
  },
};
export default ImgList;

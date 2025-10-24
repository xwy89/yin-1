const allTemplate = {
  base: [
    {
      type: 'Title',
      h: 20,
      w: 24,
      displayName: '标题',
      icon: require('../../../../assets/images/icon/input.png'),
      category: 'base',
    },
    {
      type: 'Text',
      h: 20,
      w: 24,
      displayName: '单行文本',
      icon: require('../../../../assets/images/icon/input.png'),
      category: 'base',
    },
    {
      type: 'LongText',
      h: 36,
      w: 24,
      displayName: '多行文本',
      icon: require('../../../../assets/images/icon/text.png'),
      category: 'base',
    },
    {
      type: 'CusCzrText',
      h: 20,
      w: 24,
      displayName: '承租人',
      icon: require('../../../../assets/images/icon/czr.png'),
      category: 'base',
    },
    {
      type: 'CusDzText',
      h: 20,
      w: 48,
      displayName: '地址',
      icon: require('../../../../assets/images/icon/address.png'),
      category: 'base',
    },
    {
      type: 'CusFrdbText',
      h: 20,
      w: 24,
      displayName: '法定代表人',
      icon: require('../../../../assets/images/icon/daibiaoren.png'),
      category: 'base',
    },
    {
      type: 'CusLxdhText',
      h: 20,
      w: 24,
      displayName: '联系电话',
      icon: require('../../../../assets/images/icon/phone.png'),
      category: 'base',
    },
    {
      type: 'CusZlqText',
      h: 20,
      w: 24,
      displayName: '租赁期',
      icon: require('../../../../assets/images/icon/zuqi.png'),
      category: 'base',
    },
    {
      type: 'CusXmdzText',
      h: 20,
      w: 48,
      displayName: '项目地址',
      icon: require('../../../../assets/images/icon/xiangmudizhi.png'),
      category: 'base',
    },
    {
      type: 'CusMjText',
      h: 20,
      w: 24,
      displayName: '面积',
      icon: require('../../../../assets/images/icon/mianji.png'),
      category: 'base',
    },
    {
      type: 'CusMzqText',
      h: 20,
      w: 24,
      displayName: '免租期',
      icon: require('../../../../assets/images/icon/mianzu.png'),
      category: 'base',
    },
    {
      type: 'CusZjText',
      h: 20,
      w: 24,
      displayName: '租金',
      icon: require('../../../../assets/images/icon/zujin.png'),
      category: 'base',
    },
    {
      type: 'CusDzlText',
      h: 20,
      w: 24,
      displayName: '递增率',
      icon: require('../../../../assets/images/icon/dizeng.png'),
      category: 'base',
    },
    {
      type: 'CusQzqImage',
      h: 200,
      w: 200,
      displayName: '签字区',
      icon: require('../../../../assets/images/icon/qianzi.png'),
      category: 'base',
    },
    {
      type: 'CusGzqImage',
      h: 200,
      w: 200,
      displayName: '公章区',
      icon: require('../../../../assets/images/icon/gongzhang.png'),
      category: 'base',
    },
    {
      type: 'Image',
      h: 30,
      w: 24,
      displayName: '插入图片',
      icon: require('../../../../assets/images/icon/pic.png'),
      category: 'base',
    }
  ],
};

export const cpNameSchema = (() => {
  const schema: any = {};
  Object.values(allTemplate)
    .flat()
    .forEach((v, i) => {
      schema[v.type] = v.displayName;
    });
  return schema;
})();

export default allTemplate;

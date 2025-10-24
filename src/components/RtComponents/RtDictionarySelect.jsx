import { Alert, Button, Col, Form, Input, message, Row, Select } from 'antd';
import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { getDict, setDict } from '@/utils/storage';
import { getDictionary } from '@/services/system-common';

/*
 * @Author: zhouhe
 * @Date: 2022-11-07
 * @Description: 数据字典下拉列表
 * @params: {
 *  dictType: '' //要获取的字典类型 *必传*
 *
 *  ...其他参数同antd select组件
 *
 *  onOutList: (data) => {}  //暴漏出数据列表
 *
 *
 * }
] */

const RtDictionarySelect = (props) => {
  const { dictType, placeholder, onOutList, raidoMode, ...others } = props;
  const [dictList, setDictList] = useState([]);

  useEffect(() => {
    let dict = getDict();
    if (dict && dict[dictType]) {
      if ((dictType == 'CONTRACT_STATE' && raidoMode == '04,06') || raidoMode == '05') {
        //家具家电租赁合同没有‘已冻结状态’
        dict[dictType] = dict[dictType].filter((item) => {
          return item.code !== '7';
        });
      }

      setDictList(dict[dictType]);
      onOutList && onOutList(dict[dictType]);
    } else {
      getDictionary({ dictCode: dictType }).then((data) => {
        setDictList(data);
        onOutList && onOutList(data);
        //存储
        if (!dict) dict = {};
        dict[dictType] = data;
        setDict(dict);
      });
    }
  }, [dictType]);

  return (
    <Select
      options={dictList}
      fieldNames={{ label: 'meaning', value: 'code' }}
      placeholder={placeholder}
      allowClear
      showSearch
      optionFilterProp={'meaning'}
      {...others}
    />
  );
};

RtDictionarySelect.propTypes = {
  placeholder: PropTypes.string,
  dictType: PropTypes.string.isRequired,
};

export { RtDictionarySelect };

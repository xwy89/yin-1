import {Alert, Button, Col, Form, Input, message, Row, Select} from 'antd';
import {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import {getDict, setDict} from '@/utils/storage';
import {getDictionary} from '@/services/system-common';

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

const RtDictionaryStringSelect = (
  props
) => {
  const {dictType, placeholder, onOutList, ...others} = props;
  const [dictList, setDictList] = useState([]);

  useEffect(() => {
    let dict = getDict();
    if (dict && dict[dictType]) {
      setDictList(dict[dictType]);
      onOutList && onOutList(dict[dictType]);
    } else {
      getDictionary({dictCode: dictType}).then((data) => {
        setDictList(data);
        onOutList && onOutList(data);
        //存储
        if (!dict) dict = {};
        dict[dictType] = data;
        setDict(dict);
      })
    }
  }, [dictType])

  return (
    <Select
      options={dictList}
      placeholder={placeholder}
      allowClear
      {...others}
    />
  );
};

RtDictionaryStringSelect.propTypes = {
  placeholder: PropTypes.string,
  dictType: PropTypes.string.isRequired
};

export {RtDictionaryStringSelect};

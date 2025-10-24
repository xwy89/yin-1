import { Radio } from 'antd';
import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { getDict, setDict } from '@/utils/storage';
import { getDictionary } from '@/services/system-common';
import { debounce } from '@/utils/debounce';
const RtRadioGroup = (
  props
) => {
  const { dictType, placeholder, onOutList, ...others } = props;
  const [dictList, setDictList] = useState([]);

  useEffect(() => {
    let dict = getDict();
    debounce(
      getDictionary({ dictCode: dictType }).then((data) => {
        let list = [];
        data.map((item) => {
          list.push({
            value: item.code,
            label: item.meaning
          })
        })
        setDictList(list);
        //存储
        if (!dict) dict = {};
        dict[dictType] = data;
        setDict(dict);
      })
      , 1000
    )


  }, [dictType, onOutList])

  return (
    <Radio.Group options={dictList}
      {...others} />
  );
};

RtRadioGroup.propTypes = {
  placeholder: PropTypes.string,
  dictType: PropTypes.string.isRequired
};

export { RtRadioGroup };

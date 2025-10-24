import { Checkbox } from 'antd';
import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { getDict, setDict } from '@/utils/storage';
import { getDictionary } from '@/services/system-common';


const RtCheckboxGroup = (
  props
) => {
  const { dictType, placeholder, onOutList,...others } = props;
  const [dictList, setDictList] = useState([]);

  useEffect(() => {
    let dict = getDict();
    if (dict && dict[dictType]) {
      setDictList(dict[dictType]);
      onOutList && onOutList(dict[dictType]);
    } else {
      getDictionary({ dictCode: dictType }).then((data: any) => {
        let list: any = [];
        data.map((item: any) => {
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
    }
  }, [dictType])

  return (
    <Checkbox.Group options={dictList}
      {...others} />
  );
};

RtCheckboxGroup.propTypes = {
  placeholder: PropTypes.string,
  dictType: PropTypes.string.isRequired
};

export { RtCheckboxGroup };

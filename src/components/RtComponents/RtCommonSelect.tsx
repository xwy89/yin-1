import { useEffect, useState } from "react";
import { getDictionary } from '@/services/system-common';
import { Select } from "antd";

const RtCommonSelect = (
  props: any
) => {
  const { type, ...others } = props;
  const [optionList, setOptionList] = useState([]);

  useEffect(() => {
    getDictionary({ dictCode: type }).then((data: any) => {
      let list: any = [];
      data.map((item: any) => {
        list.push({
          value: item.code,
          label: item.meaning
        })
      })
      setOptionList(list);
    })
  }, [type])

  return (
    <Select
      options={optionList}
      allowClear
      {...others}
    />
  );
}

export { RtCommonSelect }

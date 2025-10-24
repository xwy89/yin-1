import {memo} from 'react';
import {Select, Tag} from 'antd';
import styles from './index.less';
import {TMutiTextDefaultType} from '../types';

const {Option} = Select;

type DataSelectProps = {
  onChange?: (v: TMutiTextDefaultType) => void;
  value?: any;
  sourcedata: any;
};

export default memo(function DataSelect(props: DataSelectProps) {
  const {value, onChange, sourcedata} = props;

  const handleChange = (v: string) => {
    const curData = sourcedata.filter((a: any) => v === a.field)[0];
    onChange && onChange(curData || {});
  }

  return (
    <div className={styles.dataSelectWrap}>
      <Select
        defaultValue={value ? value.field : ''}
        showSearch
        style={{marginBottom: 10}}
        placeholder="请选择数据源"
        optionFilterProp="children"
        onChange={handleChange}
        filterOption={(input, option) =>
          option?.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
        }
      >
        {
          [{sourceId: '-1', field: 'none', 'name': '无'}, ...sourcedata].map((item: any) => {
            return <Option value={item.field} key={item.sourceId}>{item.name} {item.type == '1' &&
            <Tag color="blue">动态</Tag>} </Option>
          })
        }
      </Select>
    </div>
  );
});

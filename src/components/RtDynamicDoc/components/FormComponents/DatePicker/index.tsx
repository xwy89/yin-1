import { memo } from 'react';
import { DatePicker } from 'antd';
import moment from 'moment';

interface IProps {
  value?: string;
  format: string;
  onChange?: (arg:string) => void;
}

export default memo((props:IProps) => {
  const { value, format, onChange } = props;

  const handleChange = (v:moment.Moment) => {
    onChange && onChange(v.format(format))
  };

  return <DatePicker showTime onPanelChange={handleChange} onOk={handleChange} format={format} value={moment(value, format)} />
});

import {Input, Cell, DateSelect, Radio, Select, Checkbox} from 'zarm';
import styles from './baseForm.less';
import React, {ReactText, useState, useEffect, useRef} from 'react';
import {formatTime} from '../../../../utils/tool';
import req from '../../../../utils/req';
import {
  baseFormDateTpl,
  baseFormMyRadioTpl,
  baseFormMyCheckboxTpl,
  baseFormMySelectTpl,
  baseFormCascadeTpl,
  baseFormNumberTpl,
  baseFormTextAreaTpl,
  baseFormTextTpl,
  baseFormUnionType,
  baseFormTextTipTpl,
  baseFormUploadTpl,
} from '../../../FormComponents/types';

// 维护表单控件， 提高form渲染性能

type ILayout = 'hor' | 'ver';

type TBaseForm = {
  [key in baseFormUnionType]: any;
};

const BaseForm: TBaseForm = {
  Text: (
    props: baseFormTextTpl & {
      onChange: (v: string | undefined) => void;
      layout: ILayout;
    },
  ) => {
    const {layout, label, placeholder, onChange} = props;
    return layout === 'ver' ? (
      <div className={styles.radioWrap}>
        <div className={styles.radioTitle}>{label}</div>
        <Cell>
          <Input
            clearable
            type="text"
            placeholder={placeholder}
            onChange={onChange}
          />
        </Cell>
      </div>
    ) : (
      <Cell title={label}>
        <Input
          clearable
          type="text"
          placeholder={placeholder}
          onChange={onChange}
        />
      </Cell>
    );
  },
  Textarea: (
    props: baseFormTextAreaTpl & {
      onChange: (v: string | undefined) => void;
      layout: ILayout;
    },
  ) => {
    const {layout, label, placeholder, onChange} = props;
    return layout === 'ver' ? (
      <div className={styles.radioWrap}>
        <div className={styles.radioTitle}>{label}</div>
        <Cell>
          <Input
            type="text"
            rows={3}
            autoHeight
            showLength
            placeholder={placeholder}
            onChange={onChange}
          />
        </Cell>
      </div>
    ) : (
      <Cell title={label}>
        <Input
          type="text"
          rows={3}
          autoHeight
          showLength
          placeholder={placeholder}
          onChange={onChange}
        />
      </Cell>
    );
  },
  Number: (
    props: baseFormNumberTpl & {
      onChange: (v: string | undefined | number) => void;
      layout: ILayout;
    },
  ) => {
    const {layout, label, placeholder, onChange} = props;
    return layout === 'ver' ? (
      <div className={styles.radioWrap}>
        <div className={styles.radioTitle}>{label}</div>
        <Cell>
          <Input type="number" placeholder={placeholder} onChange={onChange}/>
        </Cell>
      </div>
    ) : (
      <Cell title={label}>
        <Input type="number" placeholder={placeholder} onChange={onChange}/>
      </Cell>
    );
  },
  MyRadio: (
    props: baseFormMyRadioTpl & {
      onChange: (v: string | undefined | number) => void;
    },
  ) => {
    const {label, options, onChange} = props;
    return (
      <div className={styles.radioWrap}>
        <div className={styles.radioTitle}>{label}</div>
        <Cell>
          <Radio.Group onChange={onChange}>
            {options.map((item, i) => {
              return (
                <Radio value={item.value} key={i} className={styles.radioItem}>
                  {item.label}
                </Radio>
              );
            })}
          </Radio.Group>
        </Cell>
      </div>
    );
  },
  MyCheckbox: (
    props: baseFormMyCheckboxTpl & {
      onChange: (v: Array<ReactText> | undefined) => void;
    },
  ) => {
    const {label, options, onChange} = props;
    return (
      <div className={styles.radioWrap}>
        <div className={styles.radioTitle}>{label}</div>
        <Cell>
          <Checkbox.Group onChange={onChange}>
            {options.map((item, i) => {
              return (
                <Checkbox
                  value={item.value}
                  key={i}
                  className={styles.radioItem}
                >
                  {item.label}
                </Checkbox>
              );
            })}
          </Checkbox.Group>
        </Cell>
      </div>
    );
  },
  Date: (
    props: baseFormDateTpl & { onChange: (v: Date) => void; layout: ILayout },
  ) => {
    const {layout, label, placeholder, onChange} = props;
    const [value, setValue] = useState<any>('');
    const handleChange = (v: any) => {
      setValue(v);
      onChange && onChange(formatTime('yyyy-MM-dd', v));
    };
    return layout === 'ver' ? (
      <div className={styles.radioWrap}>
        <div className={styles.radioTitle}>{label}</div>
        <Cell>
          <DateSelect
            placeholder={placeholder}
            mode="date"
            min="1949-05-15"
            max="2100-05-15"
            value={value}
            onOk={handleChange}
          />
        </Cell>
      </div>
    ) : (
      <Cell title={label}>
        <DateSelect
          placeholder={placeholder}
          mode="date"
          min="1949-05-15"
          max="2100-05-15"
          value={value}
          onOk={handleChange}
        />
      </Cell>
    );
  },
  MySelect: (
    props: baseFormMySelectTpl & {
      onChange: ((v: Record<string, any>) => void) | undefined;
      layout: ILayout;
    },
  ) => {
    const {layout, label, options, onChange} = props;
    return layout === 'ver' ? (
      <div className={styles.radioWrap}>
        <div className={styles.radioTitle}>{label}</div>
        <Cell>
          <Select dataSource={options} onOk={onChange}/>
        </Cell>
      </div>
    ) : (
      <Cell title={label}>
        <Select dataSource={options} onOk={onChange}/>
      </Cell>
    );
  },
  MyUpload: (
    props: baseFormUploadTpl & {
      onChange: (v: string | undefined) => void;
      layout: ILayout;
    },
  ) => {
    const {layout, label, onChange} = props;
    const [filename, setFileName] = useState('');
    const ref = useRef<HTMLInputElement | null>(null);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      e.persist();
      const file = e.target.files && e.target.files[0];
      if (file) {
        // 检验文件大小
        if (file.size / 1024 / 1024 > 5) {
          setFileName('文件不能超过5M');
          return;
        }
        const formData = new FormData();
        formData.append('file', file, `${file.name}.jpg`);
        setFileName(file.name);

        req.post('/tools/storage/upload', formData).then((res: any) => {
          if (res) {
            let {url} = res;
            onChange && onChange(url);
          }
        });
      }
    };
    const handleClick = () => {
      ref.current?.click();
    };

    return layout === 'ver' ? (
      <div className={styles.radioWrap}>
        <div className={styles.radioTitle}>{label}</div>
        <Cell>
          <input
            onChange={handleChange}
            type="file"
            style={{visibility: 'hidden', width: '0'}}
            ref={ref}
          />
          <span className={styles.uploadBtn} onClick={handleClick}>
            {filename ? '重新上传' : '上传文件'}
          </span>
          <span className={styles.fileText}>{filename}</span>
        </Cell>
      </div>
    ) : (
      <Cell title={label}>
        <input
          onChange={handleChange}
          type="file"
          style={{visibility: 'hidden', width: '0'}}
          ref={ref}
        />
        <span className={styles.uploadBtn} onClick={handleClick}>
          {filename ? '重新上传' : '上传文件'}
        </span>
        <span className={styles.fileText}>{filename}</span>
      </Cell>
    );
  },
  MyCascade: (
    props: baseFormCascadeTpl & {
      onChange: ((v: string) => void) | undefined;
      layout: ILayout;
    },
  ) => {
    const {layout, label, onChange} = props;
    const [options, setOptions] = useState([]);

    useEffect(() => {
      if (localStorage.getItem('dr_city')) {
        setOptions(JSON.parse(localStorage.getItem('dr_city') || ''));
        return;
      }
      req.get('/visible/city').then(res => {
        res && setOptions(res as any);
        localStorage.setItem('dr_city', JSON.stringify(res));
      });
    }, []);

    return layout === 'ver' ? (
      <div className={styles.radioWrap}>
        <div className={styles.radioTitle}>{label}</div>
        <Cell>
          <Select
            dataSource={options}
            onOk={selected => {
              const v = selected.map(item => item.value).join('');
              onChange && onChange(v);
            }}
          />
        </Cell>
      </div>
    ) : (
      <Cell title={label}>
        {/* <Select dataSource={options} onOk={onChange} /> */}
        <Select
          dataSource={options}
          onOk={selected => {
            const v = selected.map(item => item.value).join('');
            onChange && onChange(v);
          }}
        />
      </Cell>
    );
  },
  MyTextTip: (props: baseFormTextTipTpl) => {
    const {label, color, fontSize} = props;
    return <Cell title={<div style={{color, fontSize}}>{label}</div>}></Cell>;
  },
};

export default BaseForm;

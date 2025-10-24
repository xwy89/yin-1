import React, { forwardRef, useImperativeHandle, useState, useEffect, useRef } from 'react';
import { set } from 'lodash';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import BaseTable from '@/components/BaseTable';
import Tree from './tree';
import { SearchOutlined, CaretDownOutlined } from '@ant-design/icons';
// CaretDownOutlined
import {
  Descriptions,
  Form,
  Input,
  Space,
  Button,
  Drawer,
  Select,
  Modal,
  Checkbox,
  Radio,
  Card,
  Cascader,
  Dropdown,
} from 'antd';
const labelStyle = { width: '200px' };
import { Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  tags: string[];
}

const columns: ColumnsType<DataType> = [
  {
    title: '营业总收入',
    dataIndex: 'money',
    key: 'money',
  },
  // {
  //   title: '对端号码',
  //   dataIndex: 'oppositeNo',
  //   key: 'oppositeNo',
  // },
  // {
  //   title: '通话时长',
  //   dataIndex: 'durationTime',
  //   key: 'durationTime',
  // },
  // {
  //   title: '记录数',
  //   dataIndex: 'recordCount',
  //   key: 'recordCount',
  // },
];

const data: DataType[] = [
  {
    key: '1',
    money: '815331.85',
  },
];

const AddProjectManager: React.FC<{ loadData: any; ref: any }> = forwardRef(({ loadData }, ref) => {
  const [indicatorField, setIndicatorField] = useState('');
  const [field, setField] = useState('');
  const [flag, setFlag] = useState('');
  const setValue = (value: any) => {
    if (flag === 'A') {
      setIndicatorField(value);
    }
    if (flag === 'B') {
      setField(value);
    }
  };
  const [val, setVal] = useState<any>('');
  const items: MenuProps['items'] = [
    {
      key: '1',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal('汇总（SUM）')}>
          汇总（SUM）
        </a>
      ),
    },
    {
      key: '2',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal('平均（AVG）')}>
          平均（AVG）
        </a>
      ),
    },
    {
      key: '3',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal('最大值（MAX）')}>
          最大值（MAX）
        </a>
      ),
    },
    {
      key: '4',
      label: <a rel="noopener noreferrer" onClick={() => setVal('最小值（MIN）')}></a>,
    },
    {
      key: '5',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal('和（SUM）')}>
          和（SUM）
        </a>
      ),
    },
    {
      key: '6',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal('计数（COUNT）')}>
          计数（COUNT）
        </a>
      ),
    },
  ];

  const [val1, setVal1] = useState('');
  const items1: MenuProps['items'] = [
    {
      key: '1',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('等于')}>
          等于
        </a>
      ),
    },
    {
      key: '2',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('不等于')}>
          不等于
        </a>
      ),
    },
    {
      key: '3',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('大于')}>
          大于
        </a>
      ),
    },
    {
      key: '4',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('大于或等于')}>
          大于或等于
        </a>
      ),
    },
    {
      key: '5',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('小于')}>
          小于
        </a>
      ),
    },
    {
      key: '6',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('小于或等于')}>
          小于或等于
        </a>
      ),
    },
    {
      key: '7',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('包含')}>
          包含
        </a>
      ),
    },
    {
      key: '8',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('不包含')}>
          不包含
        </a>
      ),
    },
    {
      key: '9',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('模糊匹配')}>
          模糊匹配
        </a>
      ),
    },
    {
      key: '10',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('左模糊匹配')}>
          左模糊匹配
        </a>
      ),
    },
    {
      key: '11',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('有模糊匹配')}>
          有模糊匹配
        </a>
      ),
    },
    {
      key: '12',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('模糊匹配额外查询')}>
          模糊匹配额外查询
        </a>
      ),
    },
    {
      key: '13',
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal1('是否为空')}>
          是否为空
        </a>
      ),
    },
  ];

  const selectComponent = (
    <>
      {indicatorField && (
        <div>
          {val ? val + '-' : ''}
          {indicatorField}
          <Dropdown menu={{ items }} placement="bottomLeft">
            <CaretDownOutlined />
          </Dropdown>
        </div>
      )}
    </>
  );
  const treeRef = useRef<any>(null);

  const showDrawer = () => {
    setOpen(true);
  };

  const [open, setOpen] = useState(false);
  const onClose = () => {
    setOpen(false);
  };
  const [show, setShow] = useState(false);
  return (
    <>
      <div
        style={{ width: '100%', display: 'flex', border: '1px solid #dcdcdc', marginBottom: 10 }}
      >
        <div style={{ width: '20%', height: 600, borderRight: '1px solid #dcdcdc' }}>
          <div
            style={{
              padding: 10,
              height: 30,
              borderBottom: '1px solid  #dcdcdc',
              marginBottom: 10,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {' '}
            数据源
          </div>

          <div style={{ padding: 10 }}>
            <Tree setValue={setValue} ref={treeRef} />
          </div>
        </div>
        <div style={{ width: '80%', padding: 10 }}>
          <div style={{ display: 'flex', marginBottom: 20 }}>
            <div style={{ width: '10%', textAlign: 'center' }}>指标字段</div>
            <div
              style={{ width: '90%', height: 100, border: '1px solid #ccc' }}
              onClick={() => setFlag('A')}
            >
              {indicatorField && <div style={{ display: 'flex' }}>{selectComponent}</div>}
            </div>
          </div>

          <div style={{ display: 'flex', marginBottom: 20 }}>
            <div style={{ width: '10%', textAlign: 'center' }}>筛选条件</div>
            <div style={{ width: '90%' }}>
              <table style={{ width: '100%', border: '1px solid #dcdcdc' }}>
                <tr>
                  <td style={{ border: '1px solid #dcdcdc', padding: '8px', width: 300 }}>字段</td>
                  <td style={{ border: '1px solid #dcdcdc', padding: '8px', width: 300 }}>
                    操作符
                  </td>
                  <td style={{ border: '1px solid #dcdcdc', padding: '8px', width: 300 }}>
                    条件值
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #dcdcdc', padding: '8px', width: 300 }}>
                    <Input style={{ border: 'none' }} value={field} onFocus={() => setFlag('B')} />
                  </td>
                  <td style={{ border: '1px solid #dcdcdc', padding: '8px', width: 300 }}>
                    {val1}
                    <Dropdown menu={{ items: items1 }} placement="bottomLeft">
                      <CaretDownOutlined />
                    </Dropdown>
                  </td>
                  <td style={{ border: '1px solid #dcdcdc', padding: '8px', width: 300 }}>
                    <Input style={{ border: 'none' }} />
                  </td>
                </tr>
                <tr>
                  <td style={{ border: '1px solid #dcdcdc', padding: '8px', width: 300 }}>
                    &nbsp;
                  </td>
                  <td style={{ border: '1px solid #dcdcdc', padding: '8px', width: 300 }}>
                    &nbsp;
                  </td>
                  <td style={{ border: '1px solid #dcdcdc', padding: '8px', width: 300 }}>
                    &nbsp;
                  </td>
                </tr>
              </table>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
            {' '}
            <Button
              type="primary"
              onClick={() => setShow(true)}
              icon={<SearchOutlined />}
              style={{ marginRight: 10 }}
            >
              查询
            </Button>{' '}
            <Button type="primary" icon={<SearchOutlined />} onClick={showDrawer}>
              查询SQL
            </Button>
          </div>
          <div style={{ display: 'flex', marginBottom: 20 }}>
            <div style={{ width: '10%', textAlign: 'center' }}>查询结果</div>
            <div style={{ width: '90%' }}>
              <div>
                {show && (
                  <Table
                    columns={columns}
                    dataSource={data}
                    pagination={false}
                    scroll={{ y: 300 }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal title="查询SQL" onCancel={onClose} onOk={onClose} open={open}>
        SELECT <br />
        SUM(total_revenue) -- 营业总收入 <br />
        FROM FIN_D_BP_NET_PROFIT‌ A -- 净利润数据模型表 <br />
        WHERE DATE_ID = '20250801'
      </Modal>
    </>
  );
});

export default AddProjectManager;

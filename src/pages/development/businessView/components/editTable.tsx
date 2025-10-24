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
  Spin,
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
    title: '设备号码',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: '对端号码',
    dataIndex: 'age',
    key: 'age',
  },
  {
    title: '通话时长',
    dataIndex: 'address',
    key: 'address',
    filters: [
      {
        text: '汇总（SUM）',
        value: '汇总（SUM）',
      },
      {
        text: '平均（AVG）',
        value: '平均（AVG）',
      },
      {
        text: '最大值（MAX）',
        value: '最大值（MAX）',
      },
      {
        text: '最小值（MIN）',
        value: '最小值（MIN）',
      },
      {
        text: ' 和（SUM）',
        value: ' 和（SUM）',
      },
      {
        text: '计数（COUNT）',
        value: '计数（COUNT）',
      },
    ],
  },
  {
    title: '记录数',
    dataIndex: 'num',
    key: 'num',
  },
];

const data: DataType[] = [
  {
    key: '1',
    name: '13812345678',
    age: '18812345678',
    address: '100',
    num: '2',
  },
  {
    key: '2',
    name: '1800',
    age: '17767777777',
    address: '1800',
    num: '25',
  },
];

const AddProjectManager: React.FC<{ loadData: any; ref: any }> = forwardRef(({ loadData }, ref) => {
  const [indicatorField, setIndicatorField] = useState('');
  const [field, setField] = useState('');
  const [flag, setFlag] = useState('');

  const setValue = (value: any) => {
    setIndicatorField('STG_CALL');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setshowWd(true);
    }, 1000);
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
      label: (
        <a rel="noopener noreferrer" onClick={() => setVal('最小值（MIN）')}>
          最小值（MIN）
        </a>
      ),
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
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };
  const [show, setShow] = useState(false);
  const [showWd, setshowWd] = useState(false);
  const [loading, setLoading] = useState(false);
  const options = [
    { label: '设备号码', value: '设备号码' },
    { label: '对端号码', value: '对端号码' },
    { label: '网络类型', value: '网络类型' },
  ];
  const options1 = [
    { label: '通话时长', value: '通话时长' },
    { label: '开始时间', value: '开始时间' },
    { label: '结束时间', value: '结束时间' },
  ];
  const options2 = [
    { label: '呼叫分类', value: '呼叫分类' },
    { label: '基站LAC码', value: '基站LAC码' },
    { label: '基站CELL码', value: '基站CELL码' },
  ];
  const options3 = [{ label: 'IMEI号码', value: 'IMEI号码' }];

  return (
    <>
      <div
        style={{ width: '100%', display: 'flex', border: '1px solid #dcdcdc', marginBottom: 10 }}
      >
        <div style={{ width: '20%', borderRight: '1px solid #dcdcdc' }}>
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
            <div style={{ width: '10%', textAlign: 'center' }}>数据表名</div>
            <div
              style={{ width: '90%', height: 30, border: '1px solid #ccc' }}
              onClick={() => setFlag('A')}
            >
              {indicatorField}
            </div>
          </div>

          <div style={{ display: 'flex', marginBottom: 20 }}>
            <Spin spinning={loading} />
            <div style={{ width: '10%', textAlign: 'center' }}>维度选择</div>
            {showWd && (
              <div style={{ width: '90%' }}>
                <Checkbox.Group options={options} /> <br />
                <Checkbox.Group options={options1} /> <br />
                <Checkbox.Group options={options2} /> <br />
                <Checkbox.Group options={options3} />
              </div>
            )}
          </div>
          <div style={{ display: 'flex', marginBottom: 20 }}>
            <Spin spinning={loading} />
            <div style={{ width: '10%', textAlign: 'center' }}>指标选择</div>
            {showWd && (
              <div style={{ width: '90%' }}>
                <Checkbox.Group options={options} /> <br />
                <Checkbox.Group options={options1} /> <br />
                <Checkbox.Group options={options2} /> <br />
                <Checkbox.Group options={options3} />
              </div>
            )}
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
            </Button>
          </div>
          <div style={{ display: 'flex', marginBottom: 20 }}>
            <div style={{ width: '10%', textAlign: 'center' }}>结果预览</div>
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
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
            {' '}
            <Button type="primary" style={{ marginRight: 10 }}>
              查看
            </Button>
          </div>
          <div style={{ display: 'flex', marginBottom: 20 }}>
            <div style={{ width: '10%', textAlign: 'center' }}>SQL脚本</div>
            {show && (
              <div style={{ width: '90%' }}>
                <div>
                  <div>
                    CREATE TABLE DM_VIEW_USER_CALL <br />
                    AS <br />
                    SELECT <br />
                    &nbsp;&nbsp; A1.DEVICE_NO, -- "设备号码" <br />
                    &nbsp;&nbsp; A1.OPPOSITE_NO, -- "对端号码" <br />
                    &nbsp;&nbsp; DURATION_TIME, -- "通话时长" <br />
                    FROM STG_CALL A1 ;
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
});

export default AddProjectManager;

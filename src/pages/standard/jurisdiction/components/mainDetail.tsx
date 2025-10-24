// mainDetail.tsx
import React, { forwardRef, useImperativeHandle, useState, useEffect } from 'react';
import { set } from 'lodash';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import BaseTable from '@/components/BaseTable';
import moment from 'moment';
import { PlusSquareOutlined, DeleteOutlined } from '@ant-design/icons';
import { Checkbox, Spin } from 'antd';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import { Table } from 'antd';
import {
  RtSearchBtn,
  RtPageForUi,
  RtSearchForm,
  RtResetBtn,
  RtConfirm,
  RtDictionarySelect,
} from '@/components/RtComponents';

import TreeCom from './tree';
import './index.less';
import {
  DatePicker,
  Form,
  Input,
  Space,
  Button,
  Drawer,
  Select,
  Modal,
  Descriptions,
  Radio,
  message,
  Cascader,
  Upload,
} from 'antd';

const labelStyle = { width: '200px', textAlign: 'left' };
const AddProjectManager: React.FC<{ loadData: any; ref: any }> = forwardRef(({ loadData }, ref) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen1, setIsModalOpen1] = useState(false);
  const [fileIds, setFileId] = useState('');
  const [dateValue, setDateValue] = useState('');
  const dateChange = (date, dateString) => {
    setDateValue(dateString);
    console.log(date, dateString);
  };
  const authColumns = [
    {
      title: '序号',
      dataIndex: 'index',
      key: 'index',
      align: 'center',
    },
    {
      title: '字段值',
      dataIndex: 'fieldValue',
      key: 'fieldValue',
      align: 'center',
    },
    {
      title: '授权',
      dataIndex: 'authorized',
      key: 'authorized',
      align: 'center',
      render: (_, record) => (
        <Checkbox checked={record.authorized} onChange={() => handleAuthChange(record)} />
      ),
    },
  ];

  // 准备表格数据
  const [authData, setAuthData] = useState([
    { index: 1, fieldValue: 'AREA_01', authorized: false },
    { index: 2, fieldValue: 'AREA_02', authorized: false },
    { index: 3, fieldValue: 'AREA_03', authorized: false },
    { index: 4, fieldValue: 'AREA_04', authorized: false },
    { index: 5, fieldValue: 'AREA_05', authorized: false },
    { index: 6, fieldValue: 'AREA_06', authorized: false },
  ]);
  const handleAuthChange = (record) => {
    const newData = authData.map((item) => {
      if (item.index === record.index) {
        return { ...item, authorized: !item.authorized };
      }
      return item;
    });
    setAuthData(newData);
  };

  const handleCancel1 = () => {
    setIsModalOpen(false);
  };
  const [id, setId] = useState('');
  const open = (id) => {
    setCurrent(0);
    console.log('open', id);

    setId(id);
    setIsModalOpen(true);
  };
  const onChange = (e: CheckboxChangeEvent) => {
    if (e.target.checked) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setShow(true);
      }, 3000);
    }
    console.log(`checked = ${e.target.checked}`);
  };
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]); // 已授权数据（左侧表格）
  const [data1, setData1] = useState<any[]>([
    {
      id: '1',
      name: '张三',
      gender: 'U0001',
    },
    {
      id: '2',
      name: '李四',
      gender: 'U0002',
    },
  ]); // 未授权数据（右侧表格）

  const [tableParams, setTableParams] = useState({
    pagination: {
      current: 1,
      pageSize: 10,
    },
  });

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  useImperativeHandle(ref, () => ({
    open,
  }));

  // 左侧表格列（已授权用户）
  const columns = [
    {
      title: '用户姓名',
      align: 'center',
      dataIndex: 'name',
      ellipsis: true,
    },
    {
      title: '用户ID',
      align: 'center',
      dataIndex: 'gender',
    },
    {
      title: '操作',
      align: 'center',
      fixed: 'right',
      width: 60,
      render: (_, record) => (
        <Space size="small">
          <Button type="text" icon={<DeleteOutlined />} onClick={() => moveToLeft(record)} />
        </Space>
      ),
    },
  ];

  // 右侧表格列（未授权用户）
  const columns1 = [
    {
      title: '用户姓名',
      align: 'center',
      dataIndex: 'name',
    },
    {
      title: '用户ID',
      align: 'center',
      dataIndex: 'gender',
    },
    {
      title: '操作',
      align: 'center',
      fixed: 'right',
      width: 50,
      render: (_, record) => (
        <Space size="small">
          <Button
            type="primary"
            icon={<PlusSquareOutlined />}
            onClick={() => moveToRight(record)}
          />
        </Space>
      ),
    },
  ];

  const { confirm } = Modal;

  const showConfirm = () => {
    confirm({
      title: '删除',
      icon: <ExclamationCircleOutlined />,
      content: '确认删除吗?',
      onOk() {
        console.log('OK');
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  };

  function uuid(len: number, radix: number) {
    let chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
    let uuid = [],
      i;
    radix = radix || chars.length;

    if (len) {
      for (i = 0; i < len; i++) uuid[i] = chars[0 | (Math.random() * radix)];
    } else {
      let r;
      uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-';
      uuid[14] = '4';

      for (i = 0; i < 36; i++) {
        if (!uuid[i]) {
          r = 0 | (Math.random() * 16);
          uuid[i] = chars[i === 19 ? (r & 0x3) | 0x8 : r];
        }
      }
    }

    return uuid.join('');
  }

  const getCurrentDateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}`;
  };

  const [show, setShow] = useState(false);
  const [form] = Form.useForm();
  const [form1] = Form.useForm();
  const [formData, setFormData] = useState<any>({});
  const options = [
    {
      value: '业务目录',
      label: '业务目录',
      children: [
        {
          value: 'hangzhou',
          label: '测试库',
          children: [
            {
              value: 'xihu',
              label: 'TEST01',
            },
          ],
        },
      ],
    },
  ];
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent(current + 1);
  };

  const prev = () => {
    setCurrent(current - 1);
  };
  const [open1, setOpen1] = useState(false);
  const onClose = () => {
    setOpen1(false);
  };

  const callBack = (val: any) => {
    if (val && val.toString()) {
      form.setFieldsValue({
        z1: '业务视图',
        z2: val.toString(),
        z3: '账单视图',
      });
    }
    console.log('callBack', val, val.toString());
  };

  // 将右侧数据移动到左侧（授权用户）
  const moveToRight = (record: any) => {
    // 从右侧表格移除
    const newData1 = data1.filter((item) => item.id !== record.id);
    setData1(newData1);

    // 添加到左侧表格
    setData([...data, record]);
  };

  // 将左侧数据移动到右侧（取消授权）
  const moveToLeft = (record: any) => {
    // 从左侧表格移除
    const newData = data.filter((item) => item.id !== record.id);
    setData(newData);

    // 添加到右侧表格
    setData1([...data1, record]);
  };

  return (
    <Drawer
      width={'80%'}
      title="新增"
      open={isModalOpen}
      footer={null}
      onClose={handleCancel}
      destroyOnClose={true}
    >
      {current === 0 ? (
        <div style={{ width: '100%', marginLeft: '18%' }}>
          <h5>选择授权资源</h5>
          <div style={{ width: '100%', display: 'flex' }}>
            <div style={{ width: '15%' }}>
              <TreeCom callBack={callBack} />
            </div>
            <div style={{ width: '75%' }}>
              <Form
                name="basic"
                labelCol={{ span: 4 }}
                wrapperCol={{ span: 8 }}
                initialValues={{ remember: true }}
                autoComplete="off"
                form={form}
              >
                <Form.Item label="资源类型" name="z1">
                  <Input disabled />
                </Form.Item>
                <Form.Item label="资源名称" name="z2">
                  <Input disabled />
                </Form.Item>
                <Form.Item label="资源说明" name="z3">
                  <Input disabled />
                </Form.Item>
              </Form>
            </div>
          </div>
        </div>
      ) : current === 1 ? (
        <div style={{ width: '100%' }}>
          <Descriptions labelStyle={{ width: 200 }} bordered column={2}>
            <Descriptions.Item label="资源类型" span={2}>
              {form.getFieldValue('z1')}
            </Descriptions.Item>
            <Descriptions.Item label="资源名称" span={2}>
              {form.getFieldValue('z2')}
            </Descriptions.Item>
            <Descriptions.Item label="资源说明" span={2}>
              {form.getFieldValue('z3')}
            </Descriptions.Item>
          </Descriptions>
          <div
            style={{ marginTop: 10, display: 'flex', width: '100%', border: '1px solid #dcdcdc' }}
          >
            <div style={{ width: '50%' }}>
              <div
                style={{
                  borderRight: '1px solid #dcdcdc',
                  borderBottom: '1px solid #dcdcdc',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                已授权 ({data.length})
              </div>
            </div>
            <div style={{ width: '50%' }}>
              <div
                style={{
                  borderBottom: '1px solid #dcdcdc',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                未授权 ({data1.length})
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              width: '100%',
              border: '1px solid #dcdcdc',
              borderTop: '0px',
            }}
          >
            <div style={{ width: '50%', borderRight: '1px solid #dcdcdc' }}>
              <div style={{ padding: '20px 0 0 20px' }}>
                <RtSearchForm
                  form={form}
                  span={8}
                  style={{ padding: 20 }}
                  buttonSpan={4}
                  formItems={[
                    <Form.Item label="用户姓名" name="name" key={'name'}>
                      <Input placeholder="请输入" />
                    </Form.Item>,
                    <Form.Item label="用户ID" name="name" key={'name'}>
                      <Input placeholder="请输入" />
                    </Form.Item>,
                  ]}
                  buttonItem={
                    <Form.Item wrapperCol={{ span: 24, offset: 4 }}>
                      <RtSearchBtn />
                    </Form.Item>
                  }
                />
              </div>
              <BaseTable
                style={{ padding: '20px' }}
                columns={columns}
                rowKey={(record: any) => record.id}
                dataSource={data}
                pagination={{
                  position: [],
                }}
              />
            </div>
            <div style={{ width: '50%' }}>
              <div style={{ padding: '20px 0 0 20px' }}>
                <RtSearchForm
                  form={form}
                  span={8}
                  buttonSpan={4}
                  formItems={[
                    <Form.Item label="用户姓名" name="name" key={'name'}>
                      <Input placeholder="请输入" />
                    </Form.Item>,
                    <Form.Item label="用户ID" name="name" key={'name'}>
                      <Input placeholder="请输入" />
                    </Form.Item>,
                  ]}
                  buttonItem={
                    <Form.Item wrapperCol={{ span: 24, offset: 4 }}>
                      <RtSearchBtn />
                    </Form.Item>
                  }
                />
              </div>
              <BaseTable
                style={{ padding: '20px' }}
                columns={columns1}
                rowKey={(record: any) => record.id}
                dataSource={data1}
                pagination={{
                  position: [],
                }}
              />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ width: '100%' }}>
          <h5>数据授权</h5>
          <div style={{ width: '100%' }}>
            <Descriptions labelStyle={{ width: 200 }} bordered column={2}>
              <Descriptions.Item label="资源类型" span={2}>
                {form.getFieldValue('z1')}
              </Descriptions.Item>
              <Descriptions.Item label="资源名称" span={2}>
                {form.getFieldValue('z2')}
              </Descriptions.Item>
              <Descriptions.Item label="资源说明" span={2}>
                {form.getFieldValue('z3')}
              </Descriptions.Item>
            </Descriptions>
            <div
              style={{ marginTop: 10, display: 'flex', width: '100%', border: '1px solid #dcdcdc' }}
            >
              <div style={{ width: '50%' }}>
                <div
                  style={{
                    borderRight: '1px solid #dcdcdc',
                    borderBottom: '1px solid #dcdcdc',
                    height: '40px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  可进行数据授权字段
                </div>
              </div>
              <div style={{ width: '50%' }}>
                <div
                  style={{
                    borderBottom: '1px solid #dcdcdc',
                    height: '40px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  授权数据
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                width: '100%',
                border: '1px solid #dcdcdc',
                borderTop: '0px',
              }}
            >
              <div style={{ width: '50%' }}>
                <Descriptions bordered column={2}>
                  <Descriptions.Item label="地区编码" span={2}>
                    <Checkbox onChange={onChange}>AREA_ID</Checkbox>
                  </Descriptions.Item>
                  <Descriptions.Item label="用户编码" span={2}>
                    <Checkbox>USER_NO</Checkbox>
                  </Descriptions.Item>
                  <Descriptions.Item label="账户编码" span={2}>
                    <Checkbox>ACCOUNT_NO</Checkbox>
                  </Descriptions.Item>
                  <Descriptions.Item label="应缴金额" span={2}>
                    <Checkbox>SHOULD_FEE</Checkbox>
                  </Descriptions.Item>
                  <Descriptions.Item label="实缴金额" span={2}>
                    <Checkbox>FAV_FEE</Checkbox>
                  </Descriptions.Item>
                  <Descriptions.Item label="税额" span={2}>
                    <Checkbox>TAX_FEE</Checkbox>
                  </Descriptions.Item>
                  <Descriptions.Item label="科目" span={2}>
                    <Checkbox>SUBJECT_ID</Checkbox>
                  </Descriptions.Item>
                </Descriptions>
              </div>
              <div style={{ width: '50%', borderRight: '1px solid #dcdcdc' }}>
                <Spin spinning={loading}>
                  {show && (
                    <Table
                      columns={authColumns}
                      dataSource={authData}
                      pagination={false}
                      rowKey="index"
                    />
                  )}
                </Spin>
              </div>
            </div>
          </div>
        </div>
      )}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        {current === 0 ? (
          <>
            <Button
              type="primary"
              style={{ marginRight: '10px' }}
              onClick={() => {
                next();
              }}
            >
              下一步
            </Button>

            <Button onClick={handleCancel1}>取消</Button>
          </>
        ) : current === 1 ? (
          <>
            <Button style={{ marginRight: '10px' }} onClick={handleCancel1}>
              取消
            </Button>
            <Button style={{ marginRight: '10px' }} onClick={() => prev()}>
              上一步
            </Button>
            <Button
              type="primary"
              onClick={() => {
                next();
              }}
            >
              下一步
            </Button>
          </>
        ) : (
          <>
            <Button style={{ marginRight: '10px' }} onClick={() => prev()}>
              上一步
            </Button>
            <Button
              type="primary"
              onClick={() => {
                setOpen1(true);
              }}
            >
              保存
            </Button>
            <Button style={{ marginRight: '10px' }} onClick={handleCancel1}>
              取消
            </Button>
          </>
        )}
      </div>

      <Modal
        title="数据确认"
        onCancel={onClose}
        onOk={() => {
          {
            form.getFieldValue('z1');
          }
          form.validateFields().then((values) => {
            console.log(values);
            const obj = {
              z1: form.getFieldValue('z1'),
              z2: form.getFieldValue('z2'),
              z3: form.getFieldValue('z3'),
              id: id ? id : uuid(6, 10),
              h: getCurrentDateTime(),
              g: dateValue,
              e: '数据授权',
              i: 'Admin',
            };
            message.success('保存成功');
            onClose();
            loadData(obj);
            handleCancel();
            form.resetFields();
          });
        }}
        open={open1}
      >
        <Descriptions bordered column={2}>
          <Descriptions.Item label="资源类型" span={2}>
            业务视图
          </Descriptions.Item>
          <Descriptions.Item label="资源名称" span={2}>
            DM_VIEW_ACCT_INFO
          </Descriptions.Item>
          <Descriptions.Item label="资源说明" span={2}>
            账单视图
          </Descriptions.Item>
          <Descriptions.Item label="截止日期" span={2}>
            <DatePicker onChange={dateChange} />
          </Descriptions.Item>

          <Descriptions.Item label="授权类型" span={2}>
            数据授权
          </Descriptions.Item>

          <Descriptions.Item label="筛选字段" span={2}>
            地区编码
          </Descriptions.Item>
          <Descriptions.Item label="授权值" span={2}>
            AREA_01
          </Descriptions.Item>
        </Descriptions>
      </Modal>
    </Drawer>
  );
});

export default AddProjectManager;

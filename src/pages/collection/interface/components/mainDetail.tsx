import React, { forwardRef, useImperativeHandle, useState, useEffect } from 'react';
import { set } from 'lodash';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import BaseTable from '@/components/BaseTable';
import EditTable from './editTable';
import { DeleteTwoTone, EditTwoTone, SmileTwoTone } from '@ant-design/icons';
// <DeleteTwoTone />
// <EditTwoTone />
import {
  DatePicker,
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
  Upload,
} from 'antd';
const AddProjectManager: React.FC<{ loadData: any; ref: any }> = forwardRef(({ loadData }, ref) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen1, setIsModalOpen1] = useState(false);
  const [fileIds, setFileId] = useState('');
  const handleCancel1 = () => {
    setIsModalOpen(false);
  };
  const open = (id) => {
    setIsModalOpen(true);
  };
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([
    {
      pageSize: null,
      pageNumber: null,
      orderBy: null,
      sort: null,
      findAll: null,
      id: '00c7ddcd964846b9959cbdcbe5c34772',
      name: '短信业务',
      userId: '5a4b3c2d-1e0f-4f3e-8d7c-6b5a4938271f  ',
      gender: '描述',
      politicalStatus: '通用',
      position: '总经理',
      workUnit: '已授权',
      phone: '目录1-1-1',
      reason: '短信业务',
      processingTime: '2025-05-01',
      belongingRegion: '乌杨街道',
      belongingRegionCode: '500241002',
      guestScope: '朋友',
      fileId: '30752',
      eventnum: '',
      status: '已通过',
      shopId: null,
      isLeader: '0',
      remark: null,
      delFlag: 1,
      sjgxsj: '2025-06-03 09:07:34',
      inviteStatus: '0',
      videoId: null,
      pictureId: null,
    },
  ]); //表格数据
  const [tableParams, setTableParams] = useState({
    pagination: {
      current: 1,
      pageSize: 10,
    },
  }); //分页数据

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  useImperativeHandle(ref, () => ({
    open,
  }));
  const columns = [
    {
      title: '业务名称',
      align: 'center',
      dataIndex: 'name',
      width: 250,
      ellipsis: true,
    },
    {
      title: '使用描述',
      align: 'center',
      dataIndex: 'gender',
      width: 150,
    },
    {
      title: '标签',
      align: 'center',
      dataIndex: 'politicalStatus',
      width: 150,
    },
    {
      title: '归属多维目录',
      align: 'center',
      dataIndex: 'phone',
      width: 150,
    },
    {
      title: '授权状态',
      align: 'center',
      dataIndex: 'workUnit',
      width: 150,
    },
    {
      title: '职务',
      align: 'center',
      dataIndex: 'position',
      width: 150,
    },
    {
      title: '办理事由',
      align: 'center',
      dataIndex: 'reason',
      width: 150,
    },

    {
      title: '审批状态',
      align: 'center',
      dataIndex: 'status',
      width: 150,
    },
    {
      title: '操作',
      align: 'center',
      fixed: 'right',
      width: 300,
      render: (_, record) => (
        <Space size="small">
          <Button type="link" onClick={() => setIsModalOpen1(true)}>
            修改
          </Button>
          <Button type="text" danger onClick={showConfirm}>
            删除
          </Button>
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
  const [show, setShow] = useState(true);
  const [form] = Form.useForm();
  const [formData, setFormData] = useState<any>({});

  return (
    <Drawer
      width={'100%'}
      title="新增"
      open={isModalOpen}
      footer={null}
      onClose={handleCancel}
      destroyOnClose={true}
    >
      {show ? (
        <div style={{ width: '100%', marginLeft: '18%' }}>
          <Form
            name="basic"
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 8 }}
            initialValues={{ remember: true }}
            autoComplete="off"
            form={form}
          >
            <Form.Item label="接口编码" name="a" rules={[{ required: true, message: '必填项' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="接口名称" name="b" rules={[{ required: true, message: '必填项' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="选择模型" name="z" rules={[{ required: true, message: '必填项' }]}>
              <Select
                style={{ width: '100%' }}
                options={[
                  {
                    value: '营业总收入数据模型',
                    label: '营业总收入数据模型',
                  },
                  {
                    value: '销售费用接口模型',
                    label: '销售费用接口模型',
                  },

                  {
                    value: '税金及附加模型',
                    label: '税金及附加模型',
                  },
                  {
                    value: '长期伙伴订单模型',
                    label: '长期伙伴订单模型',
                  },
                  {
                    value: '租借押金数据模型',
                    label: '租借押金数据模型',
                  },
                ]}
              />
            </Form.Item>
            <Form.Item label="数据源" name="x" rules={[{ required: true, message: '必填项' }]}>
              <Select
                style={{ width: '100%' }}
                options={[
                  {
                    value: 'gbase_test01',
                    label: 'gbase_test01',
                  },
                  {
                    value: 'gbase_test02',
                    label: 'gbase_test02',
                  },
                  {
                    value: 'gbase_test03',
                    label: 'gbase_test03',
                  },
                  {
                    value: 'MySQL_test01',
                    label: 'MySQL_test01',
                  },
                ]}
              />
            </Form.Item>
            <Form.Item label="周期" name="e" rules={[{ required: true, message: '必填项' }]}>
              <Select
                style={{ width: '100%' }}
                options={[
                  {
                    value: 'D',
                    label: 'D-日接口',
                  },
                  {
                    value: 'M',
                    label: 'M-月接口',
                  },

                  {
                    value: 'H',
                    label: 'H-小时接口',
                  },
                ]}
              />
            </Form.Item>
            <Form.Item label="备注" name="o" rules={[{ required: true, message: '必填项' }]}>
              <Input.TextArea rows={3} />
            </Form.Item>
          </Form>
        </div>
      ) : (
        <div>
          <EditTable />
        </div>
      )}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        {show ? (
          <>
            <Button style={{ marginRight: '10px' }} onClick={handleCancel1}>
              取消
            </Button>
            <Button
              type="primary"
              onClick={() => {
                form.validateFields().then((values) => {
                  console.log(values);
                  setFormData({
                    ...values,
                    id: uuid(6, 10),
                    h: getCurrentDateTime(),
                    g: getCurrentDateTime(),
                    i: 'Admin',
                    d: 'CSV',
                    c: '未发布',
                  });
                  setShow(false);
                });
              }}
            >
              下一步
            </Button>
          </>
        ) : (
          <>
            <Button style={{ marginRight: '10px' }} onClick={() => setShow(true)}>
              上一步
            </Button>
            <Button
              type="primary"
              onClick={() => {
                handleCancel();
                setShow(true);
                form.resetFields();
                loadData(formData);
              }}
            >
              保存
            </Button>
          </>
        )}
      </div>
    </Drawer>
  );
});

export default AddProjectManager;

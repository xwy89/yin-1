import React, { forwardRef, useImperativeHandle, useState, useEffect } from 'react';
import { set } from 'lodash';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import BaseTable from '@/components/BaseTable';
import moment from 'moment';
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
  Card,
  Cascader,
  Upload,
} from 'antd';
import { textAlign } from 'html2canvas/dist/types/css/property-descriptors/text-align';
const labelStyle = { width: '200px', textAlign: 'left' };
const AddProjectManager: React.FC<{ fbData: any; ref: any }> = forwardRef(({ fbData }, ref) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen1, setIsModalOpen1] = useState(false);
  const [fileIds, setFileId] = useState('');
  const handleCancel1 = () => {
    setIsModalOpen(false);
  };
  const [id, setId] = useState('');
  const open = (id, a) => {
    form.setFieldValue('a', a);
    setCurrent(0);
    console.log('open', id);

    setId(id);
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
    setFormData(form.getFieldsValue());
    setCurrent(current + 1);
  };

  const prev = () => {
    setFormData(form.getFieldsValue());
    setCurrent(current - 1);
  };
  const [open1, setOpen1] = useState(false);
  const onClose = () => {
    setOpen1(false);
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
          <h5>模型配置</h5>
          <Form
            name="basic"
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 8 }}
            initialValues={{ remember: true }}
            autoComplete="off"
            form={form}
          >
            <Form.Item label="视图名称" name="a" rules={[{ required: true, message: '必填项' }]}>
              <Input disabled />
            </Form.Item>
            <Form.Item label="模型名称" name="o" rules={[{ required: true, message: '必填项' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="周期" name="p" rules={[{ required: true, message: '必填项' }]}>
              <Select
                options={[
                  {
                    value: '日',
                    label: '日',
                  },
                  {
                    value: '月',
                    label: '月',
                  },
                  {
                    value: '小时',
                    label: '小时',
                  },
                ]}
              />
            </Form.Item>
            <Form.Item label="目录" name="x" rules={[{ required: true, message: '必填项' }]}>
              <Cascader options={options} />
            </Form.Item>
          </Form>
        </div>
      ) : current === 1 ? (
        <div style={{ width: '100%', marginLeft: '18%' }}>
          <h5>调度配置</h5>
          <Form
            name="basic"
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 8 }}
            initialValues={{ remember: true }}
            autoComplete="off"
            form={form}
          >
            <Form.Item label="模型名称" name="o" rules={[{ required: true, message: '必填项' }]}>
              <Input disabled />
            </Form.Item>
            <Form.Item label="调度名称" name="xb" rules={[{ required: true, message: '必填项' }]}>
              <Input />
            </Form.Item>

            <Form.Item label="周期" name="xp" rules={[{ required: true, message: '必填项' }]}>
              <Select
                options={[
                  {
                    value: '日',
                    label: '日',
                  },
                  {
                    value: '月',
                    label: '月',
                  },
                  {
                    value: '小时',
                    label: '小时',
                  },
                ]}
              />
            </Form.Item>
            <Form.Item label="调度定时" name="xg" rules={[{ required: true, message: '必填项' }]}>
              <DatePicker
                style={{ width: '100%' }}
                format="HH:mm:ss"
                showTime={{ defaultValue: moment('00:00:00', 'HH:mm:ss') }}
              />
            </Form.Item>
          </Form>
        </div>
      ) : (
        <div style={{ width: '100%' }}>
          <h5>发布</h5>
          <div style={{ width: '100%' }} className="des-con">
            <Descriptions
              labelStyle={{ width: '33.33%', textAlign: 'center' }}
              contentStyle={{ width: '33.33%', textAlign: 'center' }}
              title="视图信息"
              layout="vertical"
              bordered
              column={3}
            >
              <Descriptions.Item label="视图名称" span={1}>
                DM_VIEW_USER_CALL
              </Descriptions.Item>
              <Descriptions.Item label="描述" span={1}>
                用户语音详单视图
              </Descriptions.Item>
              <Descriptions.Item label="所在目录" span={1}>
                业务视图-测试库-TEST01
              </Descriptions.Item>
            </Descriptions>

            <Descriptions
              labelStyle={{ width: '33.33%', textAlign: 'center' }}
              contentStyle={{ width: '33.33%', textAlign: 'center' }}
              title="模型信息"
              layout="vertical"
              bordered
              column={4}
            >
              <Descriptions.Item label="模型名称" span={1}>
                DM_D_MD_USER_CALL
              </Descriptions.Item>
              <Descriptions.Item label="周期" span={1}>
                日
              </Descriptions.Item>
              <Descriptions.Item label="模型目录" span={1}>
                业务视图-测试库-TEST01
              </Descriptions.Item>
              <Descriptions.Item label="加工脚本" span={1}>
                <a
                  href="#"
                  onClick={() => {
                    setOpen1(true);
                  }}
                >
                  查看加工脚本
                </a>
              </Descriptions.Item>
            </Descriptions>

            <Descriptions
              labelStyle={{ width: '33.33%', textAlign: 'center' }}
              contentStyle={{ width: '33.33%', textAlign: 'center' }}
              title="调度信息"
              layout="vertical"
              bordered
              column={3}
            >
              <Descriptions.Item label="调度名称" span={1}>
                {form.getFieldValue('xb')}
              </Descriptions.Item>
              <Descriptions.Item label="周期" span={1}>
                每日
              </Descriptions.Item>
              <Descriptions.Item label="运行时间" span={1}>
                06:00:00
              </Descriptions.Item>
            </Descriptions>
          </div>
        </div>
      )}
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        {current === 0 ? (
          <>
            <Button style={{ marginRight: '10px' }} onClick={handleCancel1}>
              取消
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
        ) : current === 1 ? (
          <>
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
                fbData(id);
                handleCancel();
                setShow(true);
                form.resetFields();
              }}
            >
              保存
            </Button>
          </>
        )}
      </div>
      <Modal title="加工脚本" onCancel={onClose} onOk={onClose} open={open1}>
        CREATE TABLE DM_VIEW_USER_CALL <br />
        AS <br />
        SELECT <br />
        &nbsp;&nbsp; A1.DEVICE_NO, -- "设备号码" <br />
        &nbsp;&nbsp; A1.OPPOSITE_NO, -- "对端号码" <br />
        &nbsp;&nbsp; DURATION_TIME, -- "通话时长" <br />
        FROM STG_CALL A1 ;
      </Modal>
    </Drawer>
  );
});

export default AddProjectManager;

import React, { useState, useEffect, useRef } from 'react';
import MainDetail from './components/mainDetail';
import { InboxOutlined } from '@ant-design/icons';
import editImg from '@/assets/img/signingManagement/edit.png';
import deleteImg from '@/assets/img/signingManagement/delete.png';
import lookImg from '@/assets/img/signingManagement/lookView.png';
import {
  DatePicker,
  Form,
  Input,
  Space,
  Button,
  message,
  Select,
  Modal,
  Checkbox,
  Radio,
  Card,
  Cascader,
  Upload,
} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import {
  RtSearchBtn,
  RtPageForUi,
  RtSearchForm,
  RtResetBtn,
  RtConfirm,
  RtDictionarySelect,
} from '@/components/RtComponents';
import type { TableRowSelection } from 'antd/es/table/interface';
import { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import { FilterValue, SorterResult } from 'antd/es/table/interface';
import { history } from 'umi';
import BaseTable from '@/components/BaseTable';

import { getPageInfo } from '@/services/receptionApprove';
import { set } from 'lodash';
const { TextArea } = Input;
import type { RangePickerProps } from 'antd/es/date-picker';
import moment from 'moment';
import { render } from 'react-dom';

const { RangePicker } = DatePicker;

interface FormValues {
  planName?: string;
  gsName?: string;
  renName?: string;
  // submitTime?: [moment.Moment, moment.Moment];
  signTypeStr?: string;
}

interface TableParams {
  pagination: {
    current: number;
    pageSize: number;
  };
  filters?: Record<string, FilterValue>;
  sorter?: SorterResult<any>;
}
const { Dragger } = Upload;

const WaitDone: React.FC = () => {
  const [form] = Form.useForm<FormValues>();
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen1, setIsModalOpen1] = useState(false);
  const [isModalOpen2, setIsModalOpen2] = useState(false);
  const [isModalOpen3, setIsModalOpen3] = useState(false);
  const draggableTableRef = useRef<any>(null);
  const importStepRef = useRef<any>(null);
  const mainDetailRef = useRef<any>(null);
  const [id, setId] = useState<any>(null);

  const props: UploadProps = {
    name: 'file',
    multiple: true,
    action: 'https://www.mocky.io/v2/5cc8019d300000980a055e76',
    onChange(info) {
      const { status } = info.file;
      if (status !== 'uploading') {
        console.log(info.file, info.fileList);
      }
      if (status === 'done') {
        message.success(`${info.file.name} file uploaded successfully.`);
      } else if (status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
    onDrop(e) {
      console.log('Dropped files', e.dataTransfer.files);
    },
  };
  const options = [
    {
      value: 'zhejiang',
      label: '目录1',
      children: [
        {
          value: 'hangzhou',
          label: '目录1-1',
          children: [
            {
              value: 'xihu',
              label: '目录1-1-1',
            },
          ],
        },
      ],
    },
    {
      value: 'jiangsu',
      label: '目录2',
      children: [
        {
          value: 'nanjing',
          label: '目录2-1',
          children: [
            {
              value: 'zhonghuamen',
              label: '目录2-1-1',
            },
          ],
        },
      ],
    },
  ];

  const onChange1 = (value) => {
    console.log(value);
  };
  const onChange: RangePickerProps['onChange'] = (dates, dateStrings) => {
    if (dates) {
      console.log('From: ', dates[0], ', to: ', dates[1]);
      console.log('From: ', dateStrings[0], ', to: ', dateStrings[1]);
    } else {
      console.log('Clear');
    }
  };
  const showModal = (id) => {
    setId(id);
    setIsModalOpen(true);
  };

  // {
  //   a: 'a',
  //   b: 'xxxxxx',
  //   c: 'CSV',
  //   d: null,
  //   e: 'D',
  //   f: '客服系统',
  //   g: '2025/8/6 13:44',
  //   h: '2025/8/6 13:44',
  //   i: 'Admin',
  //   id: 1,
  // },
  const [data, setData] = useState<any[]>([
    {
      id: '2',
      a: 'LOAD_D_BP_TOTAL_REVENUE',
      b: '营业总收入数据模型',
      c: 'CSV',
      d: 'FIN_D_BP_TOTAL_REVENUE',
      e: 'D',
      f: '客服系统',
      g: '2025/8/3 0:06',
      h: '2025/8/3 0:06',
      i: 'Admin',
    },
    {
      id: '3',
      a: 'LOAD_D_BP_SALES_EXPENSES',
      b: '销售费用接口模型',
      c: 'CSV',
      d: 'FIN_D_BP_SALES_EXPENSES',
      e: 'D',
      f: '客服系统',
      g: '2025/7/27 23:21',
      h: '2025/7/27 23:21',
      i: 'Admin',
    },
    {
      id: '4',
      a: 'LOAD_M_BP_TAXES_SURCHARGES',
      b: '税金及附加 模型',
      c: 'CSV',
      d: 'FIN_M_BP_TAXES_SURCHARGES',
      e: 'M',
      f: '客服系统',
      g: '2025/7/31 3:49',
      h: '2025/7/31 3:49',
      i: 'Admin',
    },
    {
      id: '5',
      a: 'LOAD_M_BP_PARTERAUTHEMSG',
      b: '长期伙伴订单模型',
      c: 'CSV',
      d: 'FIN_M_COE_PARTERAUTHEMSG',
      e: 'M',
      f: '客服系统',
      g: '2025/7/31 8:18',
      h: '2025/7/31 8:18',
      i: 'Admin',
    },
    {
      id: '6',
      a: 'LOAD_D_BP_CSSBUSIDATA_INFO',
      b: '租借押金数据模型',
      c: 'json',
      d: 'FIN_D_SSC_CSSBUSIDATA_INFO',
      e: 'D',
      f: 'CRM',
      g: '2025/7/31 17:47',
      h: '2025/7/31 17:47',
      i: 'Admin',
    },
  ]); //表格数据
  const [tableParams, setTableParams] = useState<TableParams>({
    pagination: {
      current: 1,
      pageSize: 10,
    },
  }); //分页数据

  //搜索条件tag标签

  const getParams = (): any => {
    const formData = form.getFieldsValue();
    // startTime  endTime
    if (formData?.timer) {
      formData.startTime = formData.timer ? formData.timer[0].format('YYYY-MM-DD') : '';
      formData.endTime = formData.timer ? formData.timer[1].format('YYYY-MM-DD') : '';
      delete formData.timer;
    }
    const params = {
      ...tableParams.pagination,
      ...formData,
      pageNumber: tableParams.pagination.current,
    };
    if (params.current) {
      delete params.current;
    }
    if (params.total) {
      delete params.total;
    }
    return params;
  };

  const fetchData = () => {
    setLoading(true);
    getPageInfo(getParams())
      .then((res: any) => {
        setLoading(false);
        setData(res.rows);
        console.log(res.total);

        setTableParams({
          ...tableParams,
          pagination: {
            ...tableParams.pagination,
            total: res.total,
          },
        });
      })
      .catch((err: any) => {
        setLoading(false);
      });
  };

  const handleTableChange = (
    pagination: TablePaginationConfig,
    filters: Record<string, FilterValue>,
    sorter: SorterResult<any>,
  ) => {
    setTableParams({
      pagination,
      filters,
      sorter,
    });
  };

  const searchFun = () => {
    setTableParams({
      ...tableParams,
      pagination: {
        current: 1,
        pageSize: tableParams.pagination.pageSize,
        total: tableParams.pagination.total,
      },
    });
    fetchData();
  };
  const lastFetchTime = useRef(0);

  // useEffect(() => {
  //   const now = Date.now();
  //   if (now - lastFetchTime.current > 1000) {
  //     // 1秒内只允许执行一次
  //     fetchData();
  //     lastFetchTime.current = now;
  //   }
  // }, [JSON.stringify(tableParams)]);
  const resetFun = () => {
    form.resetFields();
    setTableParams({
      ...tableParams,
      pagination: {
        current: 1,
        pageSize: tableParams.pagination.pageSize,
        total: tableParams.pagination.total,
      },
    });
    fetchData();
  };

  const searchForm = (
    <RtSearchForm
      form={form}
      span={5}
      buttonSpan={4}
      formItems={[
        <Form.Item label="姓名" name="name" key={'name'}>
          <Input placeholder="请输入" />
        </Form.Item>,
        <Form.Item label="手机号" name="phone" key={'phone'}>
          <Input placeholder="请输入" />
        </Form.Item>,
        <Form.Item label="政治面貌" name="politicalStatus" key={'politicalStatus'}>
          <Select
            options={[
              {
                value: '群众',
                label: '群众',
              },
              {
                value: '党员',
                label: '党员',
              },
            ]}
            placeholder="请选择"
          />
        </Form.Item>,

        <Form.Item label="日期范围" name="timer" key={'timer'}>
          <RangePicker />
        </Form.Item>,
        // 1.审批通过,0.审批未通过,2.审批中,3.未审批
        <Form.Item label="审批状态" name="status" key={'status'}>
          <Select
            options={[
              {
                value: '1',
                label: '审批通过',
              },
              {
                value: '0',
                label: '审批未通过',
              },
              {
                value: '2',
                label: '审批中',
              },
              {
                value: '3',
                label: '未审批',
              },
            ]}
            placeholder="请选择"
          />
        </Form.Item>,
      ]}
      buttonItem={
        <Form.Item wrapperCol={{ span: 24, offset: 4 }}>
          <RtSearchBtn onClick={searchFun} />
          <RtResetBtn onClick={resetFun} />
        </Form.Item>
      }
    />
  );
  const columns = [
    {
      title: '接口编码',
      align: 'center',
      dataIndex: 'a',
      width: 150,
      ellipsis: true,
    },
    {
      title: '接口名称',
      align: 'center',
      dataIndex: 'b',
      width: 150,
    },
    {
      title: '文件类型',
      align: 'center',
      dataIndex: 'c',
      width: 150,
    },
    {
      title: '所属规范',
      align: 'center',
      dataIndex: 'd',
      width: 150,
    },
    {
      title: '周期',
      align: 'center',
      dataIndex: 'e',
      width: 150,
    },
    {
      title: '来源系统',
      align: 'center',
      dataIndex: 'f',
      width: 150,
    },
    {
      title: '创建时间',
      align: 'center',
      dataIndex: 'g',
      width: 150,
    },
    {
      title: '修改时间',
      align: 'center',
      dataIndex: 'h',
      width: 150,
    },

    {
      title: '创建人',
      align: 'center',
      dataIndex: 'i',
      width: 150,
    },
    {
      title: '操作',
      align: 'center',
      fixed: 'right',
      width: 200,
      render: (_, record) => (
        <Space size="small">
          <div style={{ display: 'flex', justifyContent: 'space-around', width: 100 }}>
            <div
              style={{
                display: 'inline-block',
                width: 20,
                height: 20,
                backgroundImage: `url(${deleteImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                cursor: 'pointer',
              }}
            ></div>
            <div
              style={{
                display: 'inline-block',
                width: 25,
                height: 20,
                backgroundImage: `url(${lookImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                cursor: 'pointer',
              }}
            ></div>
            <div
              style={{
                display: 'inline-block',
                width: 20,
                height: 20,
                backgroundImage: `url(${editImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                cursor: 'pointer',
              }}
            ></div>
          </div>
          {/* <Button type="link" onClick={() => setIsModalOpen(true)}>
            资产注册
          </Button>
          <Button type="link" onClick={() => setIsModalOpen1(true)}>
            资产授权
          </Button> */}
        </Space>
      ),
    },
  ];

  const onSelectChange = (newSelectedRowKeys: React.Key[], newSetSelectedRows: any[]) => {
    console.log('selectedRowKeys changed: ', newSelectedRowKeys);

    setSelectedRowKeys(newSelectedRowKeys);
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    preserveSelectedRowKeys: true,
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const handleCancel1 = () => {
    setIsModalOpen1(false);
  };

  const handleCancel2 = () => {
    setIsModalOpen2(false);
  };
  const handleCancel3 = () => {
    setIsModalOpen3(false);
  };
  const onFinish = (values: any) => {
    setIsModalOpen(false);
    console.log('Success:', values);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };
  return (
    <>
      <Card>
        <div style={{ display: 'flex', width: '100%' }}>
          <div style={{ width: '70%' }}>
            <RtSearchForm
              form={form}
              span={5}
              buttonSpan={4}
              formItems={[
                <Form.Item label="名称" name="name" key={'name'}>
                  <Input placeholder="请输入" />
                </Form.Item>,
              ]}
              buttonItem={
                <Form.Item wrapperCol={{ span: 24, offset: 4 }}>
                  <RtSearchBtn onClick={searchFun} />
                </Form.Item>
              }
            />
          </div>
          <div style={{ display: 'flex', width: '30%', justifyContent: 'flex-end' }}>
            <Button onClick={() => mainDetailRef.current.open()} style={{ marginRight: '10px' }}>
              新增
            </Button>
            <Button style={{ marginRight: '10px' }}>删除</Button>
            <Button style={{ marginRight: '10px' }} onClick={() => setIsModalOpen3(true)}>
              导入
            </Button>
            <Button style={{ marginRight: '10px' }}>导出</Button>
          </div>
        </div>
        <BaseTable
          columns={columns}
          rowKey={(record: any) => record.id}
          dataSource={data}
          scroll={{ x: 500 }}
          pagination={{
            position: ['bottomRight'],
            showSizeChanger: false,
            showQuickJumper: true,
            showTotal: (total) => `共计 ${total} 条数据`,
            ...tableParams.pagination,
          }}
          loading={loading}
          onChange={handleTableChange}
        />
      </Card>

      <Modal title="资产注册" open={isModalOpen} onCancel={handleCancel} footer={null} width={800}>
        <Form
          name="basic"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item label="业务名称" name="a" rules={[{ required: true, message: '必输项!' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="使用描述" name="b" rules={[{ required: true, message: '必输项!' }]}>
            <TextArea showCount maxLength={100} />
          </Form.Item>
          <Form.Item label="标签" name="c" rules={[{ required: true, message: '必输项!' }]}>
            <Input />
          </Form.Item>

          <Form.Item
            name="d"
            label="归属多维目录"
            valuePropName="checked"
            rules={[{ required: true, message: '必输项!' }]}
          >
            <Cascader options={options} placeholder="请选择" />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button style={{ marginRight: '10px' }} onClick={handleCancel}>
              取消
            </Button>
            <Button type="primary" htmlType="submit">
              保存
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="资产授权"
        open={isModalOpen1}
        onCancel={handleCancel1}
        footer={null}
        width={800}
        maskClosable={false}
      >
        <Form
          name="basic"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item label="授权单位" name="e" rules={[{ required: true, message: '必输项!' }]}>
            <Select
              mode="multiple"
              allowClear
              style={{ width: '100%' }}
              options={[
                {
                  value: 'jack',
                  label: '北京市',
                },
                {
                  value: 'lucy',
                  label: '天津市',
                },

                {
                  value: 'Yiminghe',
                  label: '河北省',
                },
                {
                  value: 'c',
                  label: '吉林省',
                },
                {
                  value: 'd',
                  label: '辽宁省',
                },
              ]}
            />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button style={{ marginRight: '10px' }} onClick={handleCancel1}>
              取消
            </Button>
            <Button type="primary" onClick={handleCancel1}>
              保存
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="资产注册"
        open={isModalOpen2}
        onCancel={handleCancel2}
        footer={null}
        width={800}
      >
        <Form
          name="basic"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 20 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            name="f"
            label="资产目录"
            valuePropName="checked"
            rules={[{ required: true, message: '必输项!' }]}
          >
            <Cascader options={options} placeholder="请选择" />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button style={{ marginRight: '10px' }} onClick={handleCancel2}>
              取消
            </Button>
            <Button type="primary" onClick={handleCancel2}>
              保存
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title="资产导入"
        open={isModalOpen3}
        onCancel={handleCancel3}
        footer={null}
        width={800}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div>1.请下载模版</div>
          <div>
            <Button type="primary">下载模版</Button>
          </div>
        </div>
        <div style={{ marginBottom: 20 }}>2.上传文件</div>
        <Dragger {...props}>
          <p className="ant-upload-drag-icon">
            <UploadOutlined />
          </p>
          <p className="ant-upload-text">将文件退拽此处，或点击上传</p>
        </Dragger>
      </Modal>
      <MainDetail
        loadData={(obj) => {
          const arr = data.slice(0);
          arr.unshift(obj);
          setData(arr);
        }}
        ref={mainDetailRef}
      />
    </>
  );
};

export default WaitDone;

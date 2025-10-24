import React, { useState, useEffect, useRef } from 'react';
import MainDetail from './components/mainDetail';
import MainDetail1 from './components/mainDetail1';
import { ExportOutlined } from '@ant-design/icons';
import editImg from '@/assets/img/signingManagement/edit.png';
import deleteImg from '@/assets/img/signingManagement/delete.png';
import lookImg from '@/assets/img/signingManagement/lookView.png';
import fb from '@/assets/pic/send.svg';
import Tree from './tree';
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
  const mainDetailRef1 = useRef<any>(null);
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

  const [data, setData] = useState<any[]>([
    {
      id: '1',
      a: 'DM_VIEW_ACCT_INFO',
      b: '账单视图',
      c: '已发布',
      h: '2025/8/6 14:23',
      i: 'Admin',
    },
    {
      id: '2',
      a: 'DM_VIEW_PRC_UPGRADE',
      b: '套餐价值提升视图',
      c: '未发布',
      h: '2025/8/6 14:23',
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

  const columns = [
    {
      title: '视图名称',
      align: 'center',
      dataIndex: 'a',
      width: 150,
      ellipsis: true,
    },
    {
      title: '描述',
      align: 'center',
      dataIndex: 'b',
      width: 150,
    },
    {
      title: '状态',
      align: 'center',
      dataIndex: 'c',
      width: 150,
    },

    {
      title: '更新时间',
      align: 'center',
      dataIndex: 'h',
      width: 150,
    },

    {
      title: '操作人',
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
            <div
              onClick={() => {
                console.log('record', record, record.id);

                mainDetailRef1.current.open(record.id, record.a);
              }}
              style={{
                display: 'inline-block',
                width: 20,
                height: 20,
                backgroundImage: `url(${fb})`,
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
          <div style={{ display: 'flex', width: '15%' }}>
            <Tree />
          </div>
          <div style={{ width: '85%' }}>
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
                <Button
                  onClick={() => mainDetailRef.current.open()}
                  style={{ marginRight: '10px' }}
                >
                  新增
                </Button>
              </div>
            </div>
            <BaseTable
              rowSelection={{
                ...rowSelection,
              }}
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
          </div>
        </div>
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

      <MainDetail1
        fbData={(id) => {
          console.log('id', id);

          const arr = data.map((item) => {
            if (item.id == id) {
              return { ...item, c: '已发布' };
            }
            return item;
          });
          setData(arr);
        }}
        ref={mainDetailRef1}
      />
    </>
  );
};

export default WaitDone;

import React, { useState, useRef } from 'react';
import MainDetail from './components/mainDetail';
import Tree from './tree';
import {
  DatePicker,
  Form,
  Input,
  Space,
  Button,
  message,
  Select,
  Card,
  Upload,
} from 'antd';
import type { UploadProps } from 'antd';
import {
  RtSearchBtn,
  RtSearchForm,
} from '@/components/RtComponents';
import { TablePaginationConfig } from 'antd/es/table';
import { FilterValue, SorterResult } from 'antd/es/table/interface';
import BaseTable from '@/components/BaseTable';

import { getPageInfo } from '@/services/receptionApprove';
const { TextArea } = Input;
import type { RangePickerProps } from 'antd/es/date-picker';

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
      a: '登录日志',
      b: '128',
      c: '2024/8/2',
      h: '2025/8/1',
      id: 1,
    },
    {
      a: '视图日志',
      b: '12',
      c: '2024/8/2',
      h: '2025/8/1',
      id: 2,
    },
    {
      a: '在线查询日志',
      b: '9',
      c: '2024/8/2',
      h: '2025/8/1',
      id: 3,
    },
    {
      a: '对话查询日志',
      b: '72',
      c: '2024/8/2',
      h: '2025/8/1',
      id: 4,
    },
  ]);

  const [data1, setData1] = useState<any[]>([
    {
      a: '用户语音详单视图',
      b: '业务视图',
      c: 6,
      id: 1,
    },
    {
      a: '在网用户数量',
      b: '业务指标',
      c: 4,
      id: 2,
    },
    {
      a: '离网用户数量',
      b: '业务指标',
      c: 4,
      id: 3,
    },
    {
      a: '新增用户数量',
      b: '业务指标',
      c: 3,
      id: 4,
    },
    {
      a: '手机客户到达数',
      b: '业务指标',
      c: 3,
      id: 5,
    },
    {
      a: '手机单视图',
      b: '业务视图',
      c: 3,
      id: 6,
    },
    {
      a: '套餐价值提升视图',
      b: '业务视图',
      c: 1,
      id: 7,
    },
  ]);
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
      title: '日志分类',
      align: 'center',
      dataIndex: 'a',
      ellipsis: true,
    },
    {
      title: '记录日志数量',
      align: 'center',
      dataIndex: 'b',
    },
    {
      title: '开始时间',
      align: 'center',
      dataIndex: 'c',
    },

    {
      title: '结束时间',
      align: 'center',
      dataIndex: 'h',
    },
  ];

  const columns1 = [
    {
      title: '资源名称',
      align: 'center',
      dataIndex: 'a',
      ellipsis: true,
      sorter: {
        compare: (a, b) => a.a - b.a,
        multiple: 3,
      },
    },
    {
      title: '资源类型',
      align: 'center',
      dataIndex: 'b',
      sorter: {
        compare: (a, b) => a.b - b.b,
        multiple: 3,
      },
    },
    {
      title: '被引用次数',
      align: 'center',
      dataIndex: 'c',
      sorter: {
        compare: (a, b) => a.c - b.c,
        multiple: 3,
      },
    },

    {
      title: '操作',
      align: 'center',
      fixed: 'right',
      width: 100,
      render: (_, record) => (
        <Space size="small">
          <Button type="link" onClick={() => mainDetailRef.current.open()}>
            详情
          </Button>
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
  const [show, setShow] = useState(true);
  return (
    <>
      <Card>
        <div style={{ display: 'flex', width: '100%' }}>
          <div style={{ display: 'flex', width: '15%' }}>
            <Tree showTab={setShow} />
          </div>
          {show ? (
            <div style={{ width: '85%' }}>
              <div style={{ display: 'flex', width: '100%' }}>
                <div style={{ width: '70%' }}>
                  <RtSearchForm
                    form={form}
                    span={8}
                    buttonSpan={4}
                    formItems={[
                      <Form.Item label="名称" name="name" key={'name'}>
                        <RangePicker />
                      </Form.Item>,
                    ]}
                    buttonItem={
                      <Form.Item wrapperCol={{ span: 24, offset: 4 }}>
                        <RtSearchBtn onClick={searchFun} />
                      </Form.Item>
                    }
                  />
                </div>
                {/* <div style={{ display: 'flex', width: '30%', justifyContent: 'flex-end' }}>
                  <Button
                    onClick={() => mainDetailRef.current.open()}
                    style={{ marginRight: '10px' }}
                  >
                    新增
                  </Button>
                </div> */}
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
          ) : (
            <div style={{ width: '85%' }}>
              <div style={{ display: 'flex', width: '100%' }}>
                <div style={{ width: '70%' }}>
                  <RtSearchForm
                    form={form}
                    span={8}
                    buttonSpan={4}
                    formItems={[
                      <Form.Item label="资源名称" name="name" key={'name'}>
                        <Input />
                      </Form.Item>,
                      <Form.Item label="资源类型" name="name" key={'name'}>
                        <Select />
                      </Form.Item>,
                      <Form.Item label="名称" name="name" key={'name'}>
                        <RangePicker />
                      </Form.Item>,
                    ]}
                    buttonItem={
                      <Form.Item wrapperCol={{ span: 24, offset: 4 }}>
                        <RtSearchBtn onClick={searchFun} />
                      </Form.Item>
                    }
                  />
                </div>
                {/* <div style={{ display: 'flex', width: '30%', justifyContent: 'flex-end' }}>
                  <Button
                    onClick={() => mainDetailRef.current.open()}
                    style={{ marginRight: '10px' }}
                  >
                    新增
                  </Button>
                </div> */}
              </div>
              <BaseTable
                rowSelection={{
                  ...rowSelection,
                }}
                columns={columns1}
                rowKey={(record: any) => record.id}
                dataSource={data1}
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
          )}
        </div>
      </Card>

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

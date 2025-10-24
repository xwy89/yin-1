import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'umi';
import { DatePicker, Form, Input, message, Select, Card, Upload, Tree } from 'antd';
import type { UploadProps } from 'antd';
import { RtSearchBtn, RtSearchForm, RtResetBtn } from '@/components/RtComponents';
import { TablePaginationConfig } from 'antd/es/table';
import { FilterValue, SorterResult } from 'antd/es/table/interface';
import BaseTable from '@/components/BaseTable';

import { getPageInfo } from '@/services/receptionApprove';
import type { RangePickerProps } from 'antd/es/date-picker';
import { t } from '@wangeditor/editor';
const { TextArea } = Input;
interface TreeNode {
  title: string;
  key: string;
  children?: TreeNode[];
}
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
  const lookRef = useRef<any>(null);
  const generateTreeData = (path: string[]): TreeNode[] => {
    if (path.length === 0) {
      return [];
    }

    const tree: TreeNode[] = [];

    const addNode = (node: TreeNode, remainingPath: string[]) => {
      if (remainingPath.length === 0) {
        return;
      }

      const nextTitle = remainingPath[0];
      let childNode = node.children?.find((child) => child.title === nextTitle);

      if (!childNode) {
        childNode = { title: nextTitle, key: nextTitle, children: [] };
        if (!node.children) {
          node.children = [];
        }
        node.children.push(childNode);
      }

      addNode(childNode, remainingPath.slice(1));
    };

    const rootTitle = path[0];
    const rootNode: TreeNode = { title: rootTitle, key: rootTitle, children: [] };
    tree.push(rootNode);

    addNode(rootNode, path.slice(1));

    return tree;
  };
  const [id, setId] = useState<any>(null);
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
  const handleImportSuccess = () => {
    const obj = {
      a: 'a',
      b: 'GBASE物理设计器',
      c: 'CSV',
      d: null,
      e: 'D',
      f: '客服系统',
      g: '2025-07-11 11:29',
      h: '2025-07-11 11:29',
      i: 'Admin',
      id: uuid(6, 10),
    };
    const arr = data.slice(0);
    arr.unshift(obj);
    setData(arr);
    // 在这里实现导入成功后的逻辑
    message.success('导入成功！');
    // 例如：刷新数据、关闭模态框等
    setIsModalOpen3(false); // 关闭模态框
  };
  const props: UploadProps = {
    name: 'file',
    multiple: true,
    // action: 'https://www.mocky.io/v2/5cc8019d300000980a055e76', // 移除该行
    onChange(info) {
      const { status, file } = info.file;
      console.log(status);

      if (status === 'done') {
        // 模拟成功响应
      } else if (status === 'error') {
        message.error(`${file.name} file upload failed.`);
      }

      setTimeout(() => {
        handleImportSuccess();
      }, 1000);
    },
    onDrop(e) {
      console.log('Dropped files', e.dataTransfer.files);
    },
    // 自定义 beforeUpload 方法来阻止默认的上传行为
    beforeUpload: () => false,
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
      title: '报表名称',
      align: 'center',
      dataIndex: 'reportName',
      width: 200,
    },
    {
      title: '报表状态',
      align: 'center',
      dataIndex: 'reportStatus',
      width: 150,
    },
    {
      title: '创建人',
      align: 'center',
      dataIndex: 'creator',
      width: 150,
    },
    {
      title: '创建时间',
      align: 'center',
      dataIndex: 'createTime',
      width: 200,
    },
    {
      title: '上架人',
      align: 'center',
      dataIndex: 'uploader',
      width: 150,
    },
    {
      title: '最后上架时间',
      align: 'center',
      dataIndex: 'lastUploadTime',
      width: 200,
    },
    {
      title: '附加信息',
      align: 'center',
      dataIndex: 'additionalInfo',
      width: 200,
    },
    // {
    //   title: '操作',
    //   align: 'center',
    //   fixed: 'right',
    //   width: 200,
    //   render: (_, record) => (
    //     <Space size="small">
    //       {/* 操作按钮 */}
    //     </Space>
    //   ),
    // },
  ];
  const location = useLocation();

  // 获取通过 state 传递的数据
  const [treeData, setTreeData] = useState<any>([]);
  const [show, setShow] = useState<boolean>(false);
  useEffect(() => {
    const { tableName, path, desc } = location.state || '';
    if (Array.isArray(path)) {
      const newTreeData = generateTreeData(path);
      setTreeData(newTreeData);
      setShow(true);
    }
    console.log('treeData', treeData);

    console.log('Location state:tableName', location.state, tableName);
    if (tableName) {
      // 检查是否已经存在相同的记录，避免重复添加
      const newObj = {
        reportName: tableName,
        reportStatus: '已发布',
        creator: 'Admin',
        createTime: new Date().toLocaleString(),
        uploader: 'Admin',
        lastUploadTime: new Date().toLocaleString(),
        additionalInfo: desc,
        // 使用更唯一的ID
        id: Date.now() + Math.random(),
      };

      // 正确地将新对象添加到现有数据中
      setData((prevData) => [newObj, ...prevData]);
    }
  }, [location.state]);
  const [data, setData] = useState<any[]>([]);

  const onSelectChange = (newSelectedRowKeys: React.Key[], newSetSelectedRows: any[]) => {
    console.log('selectedRowKeys changed: ', newSelectedRowKeys);

    setSelectedRowKeys(newSelectedRowKeys);
  };

  return (
    <>
      <Card>
        <div style={{ width: '100%', display: 'flex' }}>
          <div style={{ width: '10%' }}>
            {show && <Tree treeData={treeData} defaultExpandAll />}
          </div>

          <div style={{ width: '90%' }}>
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
              {/* <div style={{ display: 'flex', width: '30%', justifyContent: 'flex-end' }}>
            <Button onClick={() => mainDetailRef.current.open()} style={{ marginRight: '10px' }}>
              新增
            </Button>
            <Button style={{ marginRight: '10px' }} onClick={() => setIsModalOpen3(true)}>
              导入
            </Button>
          </div> */}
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
          </div>
        </div>
      </Card>
    </>
  );
};

export default WaitDone;

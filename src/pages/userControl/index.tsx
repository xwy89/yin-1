import React, { useState, useEffect, useRef } from 'react';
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
} from 'antd';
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

import { getOperatorManageList } from '@/services/userControl';
import { set } from 'lodash';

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

const WaitDone: React.FC = () => {
  const [form] = Form.useForm<FormValues>();
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const draggableTableRef = useRef<any>(null);
  const importStepRef = useRef<any>(null);
  const mainDetailRef = useRef<any>(null);
  const [id, setId] = useState<any>(null);
  const showModal = (id) => {
    setId(id);
    setIsModalOpen(true);
  };

  const [data, setData] = useState<any[]>([
    // {
    //   id: 1,
    //   name: 'John Brown sr.',
    //   age: 60,
    //   address: 'New York No. 1 Lake Park',
    // },
    // {
    //   id: 2,
    //   name: 'Joe Black',
    //   age: 32,
    //   address: 'Sidney No. 1 Lake Park',
    // },
  ]); //表格数据
  const [tableParams, setTableParams] = useState<TableParams>({
    pagination: {
      current: 1,
      pageSize: 10,
    },
  }); //分页数据

  //搜索条件tag标签

  const columns: ColumnsType<any> = [
    {
      title: '用户姓名',
      align: 'center',
      dataIndex: 'planName',
      ellipsis: true,
    },
    {
      title: '手机号',
      align: 'center',
      dataIndex: 'signPlanType',
    },
    {
      title: '单位',
      align: 'center',
      dataIndex: 'submitUserName',
    },
    {
      title: '部门',
      align: 'center',
      dataIndex: 'submitUserPhone',
    },
    {
      title: '职务',
      align: 'center',
      dataIndex: 'approveStatusName',
    },
    {
      title: '是否管理后台用户',
      align: 'center',
      dataIndex: 'approveStatusName',
    },
    {
      title: '渝快政APP用户角色',
      align: 'center',
      dataIndex: 'approveStatusName',
    },
    {
      title: '操作',
      align: 'center',
      fixed: 'right',
      width: 120,
      render: (_, record) => (
        <Space size="small">
          <Button type="link" onClick={() => showModal(record.id)}>
            权限配置
          </Button>
        </Space>
      ),
    },
  ];
  const getParams = (): any => {
    const formData = form.getFieldsValue();
    const params = {
      ...tableParams.pagination,
      ...formData,
      pageNumber: tableParams.pagination.current,
    };

    return params;
  };

  const fetchData = () => {
    setLoading(true);
    getOperatorManageList(getParams())
      .then((res: any) => {
        setLoading(false);
        setData(res.rows);
        setTableParams({
          ...tableParams,
          pagination: {
            ...tableParams.pagination,
            total: data.total,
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
  };

  const searchForm = (
    <RtSearchForm
      form={form}
      span={6}
      buttonSpan={4}
      formItems={[
        <Form.Item label="用户姓名" name="planName" key={'planName'} id={'planName'}>
          <Input placeholder="请输入" />
        </Form.Item>,
        <Form.Item label="手机号" name="gsName" key={'gsName'} id={'gsName'}>
          <Input placeholder="请输入" />
        </Form.Item>,
        <Form.Item label="单位" name="gsName" key={'gsName'} id={'gsName'}>
          <Select
            options={[
              {
                value: 'jack',
                label: 'Jack',
              },
              {
                value: 'lucy',
                label: 'Lucy',
              },
            ]}
          />
        </Form.Item>,
        <Form.Item label="是否系统用户" name="gsName" key={'gsName'} id={'gsName'}>
          <Select
            options={[
              {
                value: '0',
                label: '否',
              },
              {
                value: '1',
                label: '是',
              },
            ]}
          />
        </Form.Item>,
        <Form.Item label="是否渝快政APP用户" name="gsName" key={'gsName'} id={'gsName'}>
          <Select
            options={[
              {
                value: '0',
                label: '否',
              },
              {
                value: '1',
                label: '是',
              },
            ]}
          />
        </Form.Item>,
        <Form.Item label="渝快政APP用户角色" name="gsName" key={'gsName'} id={'gsName'}>
          <Input placeholder="请输入" />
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
  const onFinish = (values: any) => {
    console.log('Success:', values);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };
  return (
    <>
      <RtPageForUi
        searchForm={searchForm}
        tableItem={
          <BaseTable
            columns={columns}
            rowKey={(record: any) => record.id}
            dataSource={data}
            rowSelection={rowSelection}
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
        }
      />
      <Modal title="权限配置" open={isModalOpen} onCancel={handleCancel} footer={null}>
        <Form
          name="basic"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="是否管理后台用户"
            name="username"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Radio.Group>
              <Radio value={'0'}>否</Radio>
              <Radio value={'1'}>是</Radio>
            </Radio.Group>
          </Form.Item>

          <Form.Item name="is" label="渝快政APP用户角色" valuePropName="checked">
            <Select
              style={{ width: 120 }}
              options={[
                {
                  value: 'jack',
                  label: 'Jack',
                },
                {
                  value: 'lucy',
                  label: 'Lucy',
                },

                {
                  value: 'Yiminghe',
                  label: 'yiminghe',
                },
              ]}
            />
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
    </>
  );
};

export default WaitDone;

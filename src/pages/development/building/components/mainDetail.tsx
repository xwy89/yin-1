import React, { forwardRef, useImperativeHandle, useState } from 'react';
import './index.less';
import { Space, Button, Drawer, Modal } from 'antd';
import BaseTable from '@/components/BaseTable';

const AddProjectManager: React.FC<{ fbData: any; ref: any }> = forwardRef(({ fbData }, ref) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const open = (id) => {
    setIsModalOpen(true);
  };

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

  const [data, setData] = useState<any[]>([
    {
      resourceName: '用户语音详单视图',
      resourceType: '业务视图',
      queryStatement: 'SELECT',
      triggerMethod: '授权预览',
      user: 'Admin',
      queryDate: '2025/8/1',
      queryTime: '16:06',
      id: 1,
    },
    {
      resourceName: '用户语音详单视图',
      resourceType: '业务视图',
      queryStatement: 'SELECT',
      triggerMethod: '视图查看',
      user: 'Admin',
      queryDate: '2025/8/1',
      queryTime: '16:05',
      id: 2,
    },
    {
      resourceName: '用户语音详单视图',
      resourceType: '业务视图',
      queryStatement: 'SELECT',
      triggerMethod: '视图查看',
      user: 'Admin',
      queryDate: '2025/7/31',
      queryTime: '12:01',
      id: 3,
    },
    {
      resourceName: '用户语音详单视图',
      resourceType: '业务视图',
      queryStatement: 'SELECT',
      triggerMethod: '视图查看',
      user: 'Admin',
      queryDate: '2025/7/2',
      queryTime: '9:31',
      id: 4,
    },
    {
      resourceName: '用户语音详单视图',
      resourceType: '业务视图',
      queryStatement: 'SELECT',
      triggerMethod: '视图查看',
      user: 'Admin',
      queryDate: '2025/7/2',
      queryTime: '9:25',
      id: 5,
    },
    {
      resourceName: '用户语音详单视图',
      resourceType: '业务视图',
      queryStatement: 'SELECT',
      triggerMethod: '授权预览',
      user: 'Admin',
      queryDate: '2025/4/15',
      queryTime: '13:13',
      id: 6,
    },
  ]);

  const columns = [
    {
      title: '资源名称',
      align: 'center',
      dataIndex: 'resourceName',
      ellipsis: true,
    },
    {
      title: '资源类型',
      align: 'center',
      dataIndex: 'resourceType',
    },
    {
      title: '查询语句',
      align: 'center',
      dataIndex: 'queryStatement',
    },
    {
      title: '触发方式',
      align: 'center',
      dataIndex: 'triggerMethod',
    },
    {
      title: '用户',
      align: 'center',
      dataIndex: 'user',
    },
    {
      title: '查询日期',
      align: 'center',
      dataIndex: 'queryDate',
    },
    {
      title: '查询时间',
      align: 'center',
      dataIndex: 'queryTime',
    },
    {
      title: '操作',
      align: 'center',
      fixed: 'right',
      width: 100,
      render: (_, record) => (
        <Space size="small">
          <Button type="link" onClick={() => setOpen1(true)}>
            查看SQL
          </Button>
        </Space>
      ),
    },
  ];
  const [open1, setOpen1] = useState(false);
  const onClose = () => {
    setOpen1(false);
  };
  return (
    <Drawer
    width={'80%'}
      title="详情"
      open={isModalOpen}
      footer={null}
      onClose={handleCancel}
      destroyOnClose={true}
    >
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
      />

      <Modal onCancel={onClose} onOk={onClose} open={open1}>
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

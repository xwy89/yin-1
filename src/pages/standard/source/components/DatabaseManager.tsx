import React, { useState } from 'react';
import { Button, Table, Modal, Form, Input, Space, Popconfirm, message, Select } from 'antd';
import type { ColumnsType } from 'antd/es/table';

const { Option } = Select;

interface DatabaseItem {
  id: string;
  name: string;
  ip: string;
  port: string;
  username: string;
  addTime: string;
  operator: string;
  driverType: string;
  driverPath: string;
}

// 默认数据库数据
const defaultDbData: DatabaseItem[] = [
  {
    id: '1',
    name: '测试库GBase 01',
    ip: '10.155.14.201',
    port: '5258',
    username: 'TEST01',
    addTime: '2025/7/20  9:10:00',
    operator: 'Admin',
    driverType: 'sqlite',
    driverPath: '/path/to/driver',
  },
  {
    id: '2',
    name: '测试库MySql 01',
    ip: '10.155.14.203',
    port: '3306',
    username: 'TEST01',
    addTime: '2025/7/21  9:10:00',
    operator: 'Admin',
    driverType: 'mysql',
    driverPath: '/path/to/driver',
  },
];

// 数据库管理组件
const DatabaseManager: React.FC = () => {
  const [dbData, setDbData] = useState<DatabaseItem[]>(defaultDbData);
  const [isDbModalOpen, setIsDbModalOpen] = useState(false);
  const [editingDbItem, setEditingDbItem] = useState<DatabaseItem | null>(null);
  const [dbForm] = Form.useForm();

  const dbColumns: ColumnsType<DatabaseItem> = [
    {
      title: '序号',
      key: 'index',
      render: (_, __, index) => index + 1,
    },
    { title: '数据库名称', dataIndex: 'name', key: 'name' },
    { title: 'IP', dataIndex: 'ip', key: 'ip' },
    { title: '端口', dataIndex: 'port', key: 'port' },
    { title: '用户名', dataIndex: 'username', key: 'username' },
    { title: '添加时间', dataIndex: 'addTime', key: 'addTime' },
    { title: '操作人', dataIndex: 'operator', key: 'operator' },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <a onClick={() => handleDbEdit(record)}>编辑</a>
          <Popconfirm
            title="确定删除吗？"
            onConfirm={() => handleDbDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <a>删除</a>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleDbAdd = () => {
    setEditingDbItem(null);
    dbForm.resetFields();
    setIsDbModalOpen(true);
  };

  const handleDbEdit = (record: DatabaseItem) => {
    setEditingDbItem(record);
    dbForm.setFieldsValue(record);
    setIsDbModalOpen(true);
  };

  const handleDbDelete = (id: string) => {
    const newData = dbData.filter((item) => item.id !== id);
    setDbData(newData);
    message.success('删除成功');
  };

  const handleDbOk = () => {
    dbForm.validateFields().then((values) => {
      if (editingDbItem) {
        const newData = dbData.map((item) =>
          item.id === editingDbItem.id ? { ...item, ...values } : item,
        );
        setDbData(newData);
        message.success('编辑成功');
      } else {
        const newItem: DatabaseItem = {
          id: Date.now().toString(),
          ...values,
          addTime: new Date().toLocaleString(),
          operator: 'Admin',
        };
        const newData = [...dbData, newItem];
        setDbData(newData);
        message.success('新增成功');
      }
      setIsDbModalOpen(false);
      dbForm.resetFields();
    });
  };

  const handleDbCancel = () => {
    setIsDbModalOpen(false);
    dbForm.resetFields();
  };

  const handleTestConnection = () => {
    message.success('测试链接成功');
  };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={handleDbAdd}>
          新增数据库
        </Button>
      </div>
      <Table columns={dbColumns} dataSource={dbData} rowKey="id" pagination={false} />
      <Modal
        title={editingDbItem ? '编辑数据库' : '新增数据库'}
        open={isDbModalOpen}
        onOk={handleDbOk}
        onCancel={handleTestConnection}
        okText="添加"
        cancelText="测试"
      >
        <Form form={dbForm} layout="vertical">
          <Form.Item
            name="name"
            label="数据库名称"
            rules={[{ required: true, message: '请输入数据库名称' }]}
          >
            <Input placeholder="请输入数据库名称" />
          </Form.Item>
          <Form.Item name="ip" label="IP" rules={[{ required: true, message: '请输入IP地址' }]}>
            <Input placeholder="请输入IP地址" />
          </Form.Item>
          <Form.Item name="port" label="端口" rules={[{ required: true, message: '请输入端口' }]}>
            <Input placeholder="请输入端口" />
          </Form.Item>
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item
            name="password"
            label="密码"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <Form.Item name="schema" label="SCHEMA">
            <Input placeholder="请输入SCHEMA" />
          </Form.Item>
          <Form.Item name="driverType" label="驱动类型">
            <Select placeholder="请选择驱动类型">
              <Option value="sqlite">SQLite</Option>
              <Option value="db2">DB2</Option>
              <Option value="denodo8">Denodo 8</Option>
              <Option value="greenplum">Green Plum</Option>
              <Option value="mysql">MySQL</Option>
              <Option value="mysql5">MySQL 5</Option>
              <Option value="mssql">MS SQL Server</Option>
              <Option value="odbc">ODBC</Option>
              <Option value="oracle">ORACLE</Option>
              <Option value="postgresql">PostgreSql</Option>
              <Option value="vertica">Vertica</Option>
              <Option value="teradata">TeraData</Option>
            </Select>
          </Form.Item>
          <Form.Item name="driverPath" label="驱动路径">
            <Input placeholder="请输入驱动路径" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DatabaseManager;

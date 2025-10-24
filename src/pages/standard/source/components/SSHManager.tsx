import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, message } from 'antd';

const SSHManager: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [dataSource, setDataSource] = useState([
    {
      id: 1,
      name: '测试机01',
      ip: '10.155.12.2',
      port: 22,
      account: 'Jltest01',
      addTime: '2025/7/22  9:10:00',
      operator: 'Admin',
    },
    {
      id: 2,
      name: '测试机02',
      ip: '10.155.12.3',
      port: 22,
      account: 'Jltest01',
      addTime: '2025/8/1  9:10:00',
      operator: 'Admin',
    },
  ]);
  const [form] = Form.useForm();

  const columns = [
    { title: '序号', dataIndex: 'id', key: 'id' },
    { title: 'SSH主机名称', dataIndex: 'name', key: 'name' },
    { title: 'IP', dataIndex: 'ip', key: 'ip' },
    { title: '端口', dataIndex: 'port', key: 'port' },
    { title: '账号', dataIndex: 'account', key: 'account' },
    { title: '添加时间', dataIndex: 'addTime', key: 'addTime' },
    { title: '操作人', dataIndex: 'operator', key: 'operator' },
    {
      title: '操作',
      key: 'action',
      render: (text, record) => (
        <div>
          <Button type="link" onClick={() => handleDelete(record.id)}>
            删除
          </Button>
          <Button type="link" onClick={() => handleView(record.id)}>
            查看
          </Button>
          <Button type="link" onClick={() => handleEdit(record.id)}>
            修改
          </Button>
        </div>
      ),
    },
  ];

  const showModal = () => {
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      // 创建新数据项
      const newData = {
        id: dataSource.length + 1,
        ...values,
        port: 22, // 端口固定为22
        addTime: new Date().toLocaleDateString(),
        operator: 'Admin',
      };

      // 更新数据源
      setDataSource([...dataSource, newData]);

      message.success('添加成功');
      setIsModalVisible(false);
    });
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleDelete = (id: number) => {
    setDataSource(dataSource.filter((item) => item.id !== id));
    message.success('删除成功');
  };

  const handleView = (id: number) => {
    // 查看逻辑
    console.log('查看SSH主机', id);
  };

  const handleEdit = (id: number) => {
    // 编辑逻辑
    console.log('编辑SSH主机', id);
  };

  return (
    <div>
      <Button type="primary" onClick={showModal} style={{ marginBottom: 16 }}>
        新增SSH主机
      </Button>
      <Table columns={columns} dataSource={dataSource} pagination={false} />
      <Modal
        title="新增SSH主机"
        open={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="SSH主机名称"
            name="name"
            rules={[{ required: true, message: '请输入SSH主机名称' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="IP" name="ip" rules={[{ required: true, message: '请输入IP地址' }]}>
            <Input />
          </Form.Item>
          <Form.Item
            label="端口"
            name="port"
            initialValue={22}
            rules={[{ required: true, message: '请输入端口' }]}
          >
            <Input disabled />
          </Form.Item>
          <Form.Item
            label="账号"
            name="account"
            rules={[{ required: true, message: '请输入账号' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password />
          </Form.Item>
          <Form.Item
            label="超时时间"
            name="timeout"
            rules={[{ required: true, message: '请输入超时时间' }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default SSHManager;

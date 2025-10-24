import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { Form, Input, Button, Drawer, Select, message } from 'antd';

const AddProjectManager: React.FC<{ loadData: any }> = forwardRef(({ loadData }, ref) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // 初始步骤为1
  const [id, setId] = useState('');
  const [form] = Form.useForm();

  const open = (rec?: any) => {
    // 重置状态
    setCurrentStep(1);
    form.resetFields();

    if (rec?.id) {
      setId(rec.id);
      // 设置表单字段值，确保所有字段都被正确设置
      form.setFieldsValue({
        a: rec.a || '', // 规则名称
        b: rec.b || '', // 规则描述
        c: rec.c || '', // 正则表达式
        e: rec.e || '', // 规则类型
      });
    } else {
      setId('');
    }
    setIsModalOpen(true);
  };

  useImperativeHandle(ref, () => ({
    open,
  }));

  const handleCancel = () => {
    setIsModalOpen(false);
    setCurrentStep(1); // 关闭时重置步骤
  };

  const Step1 = () => (
    <>
      <Form.Item label="规则名称" name="a" rules={[{ required: true, message: '必填项' }]}>
        <Input />
      </Form.Item>
      <Form.Item label="规则类型" name="e" rules={[{ required: true, message: '必填项' }]}>
        <Select
          options={[
            {
              value: '正则表达式',
              label: '正则表达式',
            },
            {
              value: '自建函数',
              label: '自建函数',
            },
            {
              value: '通用',
              label: '通用',
            },
          ]}
        />
      </Form.Item>
    </>
  );

  const Step2 = () => (
    <>
      <Form.Item label="规则名称" name="a">
        <Input disabled />
      </Form.Item>
      <Form.Item label="规则类型" name="e">
        <Select
          disabled
          options={[
            {
              value: '正则表达式',
              label: '正则表达式',
            },
            {
              value: '自建函数',
              label: '自建函数',
            },
            {
              value: '通用',
              label: '通用',
            },
          ]}
        />
      </Form.Item>
      <Form.Item label="规则描述" name="b" rules={[{ required: true, message: '必填项' }]}>
        <Input.TextArea />
      </Form.Item>
      <Form.Item label="正则表达式" name="c" rules={[{ required: true, message: '必填项' }]}>
        <Input />
      </Form.Item>
    </>
  );

  const renderFooter = () => {
    if (currentStep === 1) {
      return (
        <>
          <Button onClick={() => setCurrentStep(2)}>下一步</Button>
          <Button onClick={handleCancel}>取消</Button>
        </>
      );
    } else if (currentStep === 2) {
      return (
        <>
          <Button onClick={() => setCurrentStep(1)}>上一步</Button>
          <Button type="primary" onClick={handleSave}>
            保存
          </Button>
          <Button onClick={handleCancel}>取消</Button>
        </>
      );
    }
    return null;
  };

  function uuid(len: number, radix: number) {
    let chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
    let uuid = [];
    let i;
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

  const handleSave = () => {
    form.validateFields().then((values) => {
      const currentTime = getCurrentDateTime();
      const obj = {
        ...values,
        id: id ? id : uuid(6, 10),
        g: currentTime, // 创建时间
        h: currentTime, // 更新时间
        i: 'Admin', // 创建人
      };
      message.success('保存成功');
      handleCancel();
      loadData(obj);
    });
  };

  return (
    <Drawer
      width={'80%'}
      title={id ? '修改' : '新增'}
      open={isModalOpen}
      footer={null}
      onClose={handleCancel}
      destroyOnClose={true}
    >
      <div style={{ width: '100%', marginLeft: '18%' }}>
        <Form
          name="basic"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 8 }}
          initialValues={{ remember: true }}
          autoComplete="off"
          form={form}
        >
          {currentStep === 1 && <Step1 />}
          {currentStep === 2 && <Step2 />}
        </Form>
      </div>
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        {renderFooter()}
      </div>
    </Drawer>
  );
});

export default AddProjectManager;

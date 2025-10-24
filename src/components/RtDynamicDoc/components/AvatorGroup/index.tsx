import {useState, memo, useRef} from 'react';
import {
  Avatar,
  Button,
  Modal,
  Tabs,
  Form,
  Select,
  Input,
  InputNumber,
  Popconfirm,
} from 'antd';
import Upload from '../FormComponents/Upload';
import {Store} from 'antd/lib/form/interface';
import {UnControlled as CodeMirror} from 'react-codemirror2';
import {useIntl, history} from 'umi';
import req from '../../utils/req';
import styles from './index.less';

require('codemirror/mode/jsx/jsx');
require('codemirror/mode/css/css');
require('codemirror/mode/javascript/javascript');

const {TabPane} = Tabs;
const {Option} = Select;

const react_code = `import styles from './index.less';
import React, { memo, useState } from 'react';
import { IHeaderConfig } from './schema';

const Header = memo((props: IHeaderConfig) => {
  const { cpName, bgColor, logo, height } = props;

  return (
    <header className={styles.header} style={{ backgroundColor: bgColor, height: height + 'px' }}>
      <div className={styles.logo}>

      </div>
    </header>
  );
});

export default Header;`;

const less_code = `.header {
    box-sizing: content-box;
    padding: 3px 12px;
    background-color: #000;
    .logo {
      max-width: 160px;
      overflow: hidden;
      img {
        height: 100%;
        object-fit: contain;
      }
    }
  }
`;

const schema_code = `const Header = {
    editData: [
      ...baseConfig,
      {
        key: 'bgColor',
        name: '背景色',
        type: 'Color',
      },
      {
        key: 'height',
        name: '高度',
        type: 'Number',
      },
      {
        key: 'logo',
        name: 'logo',
        type: 'Upload',
        isCrop: false,
        cropRate: 1000 / 618,
      }
    ],
    config: {
      ...baseDefault,
      bgColor: 'rgba(245,245,245,1)',
      logo: [
        {
          uid: '001',
          name: 'image.png',
          status: 'done',
          url: 'https://www.yqage.com/cdn/img/h5logo.png',
        },
      ],
      height: 50,
    },
  };

  export default Header;
`;

const normFile = (e: any) => {
  console.log('Upload event:', e);
  if (Array.isArray(e)) {
    //待修改
    return e;
  }
  return e && e.fileList;
};

const formItemLayout = {
  labelCol: {span: 6},
  wrapperCol: {span: 16},
};

interface IProp {
  collapsed: boolean;
}

const AvatorGrounp = (props: IProp) => {
  const {collapsed} = props;
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [curTab, setCurTab] = useState('1');
  const [errTip, setErrTip] = useState('');
  const [form] = Form.useForm();
  const codeRef = useRef<any>({
    react: '',
    css: '',
    schema: '',
  });

  const intl = useIntl();

  const handleOk = () => {
    if (codeRef.current['react'].length < 50) {
      setErrTip(
        intl.formatMessage({id: 'dr.codeErrorTip'}, {name: 'React'}),
      );
      setCurTab('1');
    } else if (codeRef.current['schema'].length < 50) {
      setErrTip(
        intl.formatMessage({id: 'dr.codeErrorTip'}, {name: 'Schema'}),
      );
      setCurTab('3');
    } else {
      if (!codeRef.current['form']) {
        setCurTab('4');
        setErrTip('请填写组件信息');
        return;
      }
      form.validateFields()
        .then(values => {
          codeRef.current['form'] = {
            ...values,
            icon: values.icon[0].url,
          };
          req.post('/visible/cp/save', codeRef.current).then(res => {
            setIsModalVisible(false);
          });
        })
        .catch(errorInfo => {
          console.log(errorInfo);
          setCurTab('4');
        });
    }
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleTabClick = (v: string) => {
    setCurTab(v);
  };

  const handlechange = () => {
    codeRef.current['form'] = form.getFieldsValue();
  };

  const onFinish = (v: Store) => {
  };

  const codeEditorChange = (
    _editor: CodeMirror.Editor,
    _data: CodeMirror.EditorChange,
    value: string,
    type: string,
  ) => {
    // console.log(_data, value, type)
    codeRef.current[type] = value;
  };

  const jumpCustomPage = () => {
    history.push('/custom');
  };

  return (
    <>
      <Avatar.Group style={{padding: '12px 0 16px', marginLeft: '10px'}}>
        {collapsed ? (
          <Avatar style={{backgroundColor: '#f56a00'}}>元器</Avatar>
        ) : (
          <div>
            {/*<a style={{ marginRight: '8px' }}>*/}
            {/*  🎉 {intl.formatMessage({ id: 'dr.userNumTip' })}*/}
            {/*</a>*/}
            {/*<Button*/}
            {/*  type="primary"*/}
            {/*  style={{ marginRight: '8px' }}*/}
            {/*  onClick={showModal}*/}
            {/*>*/}
            {/*  {intl.formatMessage({ id: 'dr.upload' })}*/}
            {/*</Button>*/}
            <div style={{width: 165, display: 'inline-flex'}}></div>
            <Popconfirm
              title="当前可能存在未保存的内容,确定离开此页面?"
              onConfirm={jumpCustomPage}
              okText="是"
              cancelText="否"
            >
              <Button type="primary" ghost>
                {/*{intl.formatMessage({id: 'dr.custom'})}*/}定 制 组 件
              </Button>
            </Popconfirm>
          </div>
        )}
      </Avatar.Group>
      <Modal
        title={intl.formatMessage({id: 'dr.upload'})}
        width={900}
        visible={isModalVisible}
        okText={intl.formatMessage({id: 'dr.submit'})}
        cancelText={intl.formatMessage({id: 'dr.cancel'})}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Tabs activeKey={curTab} onChange={handleTabClick}>
          <TabPane tab="react" key="1">
            <CodeMirror
              value={react_code}
              className={styles.codeWrap}
              options={{
                mode: 'jsx',
                theme: 'material',
                lineNumbers: true,
              }}
              onChange={(editor, data, value) =>
                codeEditorChange(editor, data, value, 'react')
              }
            />
          </TabPane>
          <TabPane tab="less" key="2">
            <CodeMirror
              value={less_code}
              className={styles.codeWrap}
              options={{
                mode: 'css',
                theme: 'material',
                lineNumbers: true,
              }}
              onChange={(editor, data, value) =>
                codeEditorChange(editor, data, value, 'css')
              }
            />
          </TabPane>
          <TabPane tab="schema" key="3">
            <CodeMirror
              value={schema_code}
              className={styles.codeWrap}
              options={{
                mode: 'javascript',
                theme: 'material',
                lineNumbers: true,
              }}
              onChange={(editor, data, value) =>
                codeEditorChange(editor, data, value, 'schema')
              }
            />
          </TabPane>
          <TabPane tab={intl.formatMessage({id: 'dr.cpConfig'})} key="4">
            <Form
              form={form}
              name={`form_cp`}
              {...formItemLayout}
              onFinish={onFinish}
              onValuesChange={handlechange}
            >
              <Form.Item
                label={intl.formatMessage({id: 'dr.cpName'})}
                name="cpName"
                rules={[
                  {
                    required: true,
                    message: intl.formatMessage(
                      {id: 'dr.cpInfoError'},
                      {text: intl.formatMessage({id: 'dr.cpName'})},
                    ),
                  },
                ]}
              >
                <Input
                  placeholder={intl.formatMessage(
                    {id: 'dr.cpInfoError'},
                    {text: intl.formatMessage({id: 'dr.cpName'})},
                  )}
                />
              </Form.Item>
              <Form.Item
                label={intl.formatMessage({id: 'dr.cpEnName'})}
                name="cpField"
                rules={[
                  {
                    required: true,
                    message: intl.formatMessage(
                      {id: 'dr.cpInfoError'},
                      {text: intl.formatMessage({id: 'dr.cpName'})},
                    ),
                  },
                ]}
              >
                <Input
                  placeholder={intl.formatMessage(
                    {id: 'dr.cpInfoError'},
                    {text: intl.formatMessage({id: 'dr.cpEnName'})},
                  )}
                />
              </Form.Item>
              <Form.Item
                label={intl.formatMessage({id: 'dr.cpCate'})}
                name="cate"
                rules={[
                  {
                    required: true,
                    message: intl.formatMessage(
                      {id: 'dr.cpInfoError'},
                      {text: intl.formatMessage({id: 'dr.cpName'})},
                    ),
                  },
                ]}
              >
                <Select
                  placeholder={intl.formatMessage(
                    {id: 'dr.cpInfoError'},
                    {text: intl.formatMessage({id: 'dr.cpCate'})},
                  )}
                >
                  <Option value="base">
                    {intl.formatMessage({id: 'dr.base'}) +
                    ' ' +
                    intl.formatMessage({id: 'dr.cp'})}
                  </Option>
                  <Option value="media">
                    {intl.formatMessage({id: 'dr.media'}) +
                    ' ' +
                    intl.formatMessage({id: 'dr.cp'})}
                  </Option>
                  <Option value="visible">
                    {intl.formatMessage({id: 'dr.chart'}) +
                    ' ' +
                    intl.formatMessage({id: 'dr.cp'})}
                  </Option>
                  <Option value="shop">
                    {intl.formatMessage({id: 'dr.shop'}) +
                    ' ' +
                    intl.formatMessage({id: 'dr.cp'})}
                  </Option>
                </Select>
              </Form.Item>
              <>
                <Form.Item
                  label={intl.formatMessage({id: 'dr.cpWidth'})}
                  name="width"
                  rules={[{required: true, message: '请设置组件默认宽度'}]}
                >
                  <InputNumber min={0} max={24}/>
                </Form.Item>
                <div className={styles.digTip}>
                  组件宽度为栅格值, 一共24栅格, 1栅格表示移动设备屏幕宽度的1/24
                </div>
              </>
              <>
                <Form.Item
                  label={intl.formatMessage({id: 'dr.cpHeight'})}
                  name="height"
                  rules={[{required: true, message: '请设置组件默认高度'}]}
                >
                  <InputNumber min={0}/>
                </Form.Item>
                <div className={styles.digTip}>
                  组件高度为相对值, 1单位 = 2px
                </div>
              </>
              <Form.Item
                label={intl.formatMessage({id: 'dr.cpImg'})}
                name="icon"
                getValueFromEvent={normFile}
              >
                <Upload cropRate={1} isCrop={true}/>
              </Form.Item>
            </Form>
          </TabPane>
        </Tabs>
        {!!errTip && (
          <div style={{color: 'red', marginTop: '10px'}}>{errTip}</div>
        )}
      </Modal>
    </>
  );
};

export default memo(AvatorGrounp);

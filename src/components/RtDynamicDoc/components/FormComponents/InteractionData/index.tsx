import {useState, memo, ChangeEvent} from 'react';
import {Select, Input, Modal, Button, message, InputNumber, Tooltip} from 'antd';
import {QuestionCircleFilled} from '@ant-design/icons';
import {UnControlled} from 'react-codemirror2';
import XEditor from '../XEditor';
import Color from '../Color';
import {TInteractionDefaultType} from '../types';
import styles from './index.less';
import {debounce} from '../../../utils/tool';

require('codemirror/mode/javascript/javascript');

type InteractionDataProps = {
  value?: TInteractionDefaultType;
  onChange?: (v: TInteractionDefaultType) => void;
};

interface ItemProps {
  n: string;
  t: string;
}

const {Option} = Select;

const InteractionDataComponent = (props: InteractionDataProps) => {
  const {onChange, value} = props;
  const {
    type,
    title,
    content,
    params,
    height,
    width,
    okText,
    cancelText,
    onOk,
    btnColor = 'rgba(47,84,235,1)'
  } = value || {};
  const [curType, setCurType] = useState(type);
  const [visible, setVisible] = useState(false);
  const [myPage, setMyPage] = useState<any>([]);

  const formData: any = {...value}

  const handleChange = (v: string) => {
    setCurType(v)
  }

  const handleCodeChange = (
    _editor: CodeMirror.Editor,
    _data: CodeMirror.EditorChange,
    value: string,
  ) => {
    formData['content'] = value;
  };

  const onFormItemChange = (e: ChangeEvent<HTMLInputElement>, key: string) => {
    formData[key] = e.target.value;
  }

  const onFormItemCustomChange = (val: string | number | null | undefined, key: string) => {
    formData[key] = val;
  }

  const handleOk = () => {
    if (curType === 'link') {
      try {
        console.log('json', formData['params'] && JSON.parse(formData['params']))
      } catch (err) {
        message.error('非法的json格式')
        return
      }
    }

    onChange && onChange({...formData, type: curType})
    setVisible(false)
  }

  const handleCancel = () => {
    setVisible(false)
  }

  const openModal = () => {
    setVisible(true)
  }

  const handleSaveEditor = (html: string) => {
    formData['content'] = html;
  }

  const onFocus = () => {
    const myPage = localStorage.getItem('myPage') || '[]';
    setMyPage(JSON.parse(myPage))
  }

  const handleParamChange = (
    _editor: CodeMirror.Editor,
    _data: CodeMirror.EditorChange,
    value: string,
  ) => {
    formData['params'] = value;
  }

  const onSearch = (v: string) => {
    setMyPage((prev: ItemProps) => [...prev, {n: v, t: v}])
  }

  return <div className={styles.interactionWrap}>
    <Button type="primary" onClick={openModal}>设置交互</Button>
    <Modal
      title="按钮交互设置"
      visible={visible}
      width={600}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="确定"
      cancelText="取消"
    >
      <div className={styles.selectBox}>
        <span className={styles.formLabel}>交互类型: </span>
        <Select placeholder="请选择交互类型" defaultValue={curType} onChange={handleChange} style={{width: '100%'}}>
          <Option value="link">跳转链接</Option>
          <Option value="modal">打开弹窗</Option>
          <Option value="code">自定义代码</Option>
          <Option value="phone">拨打电话</Option>
          <Option value="toTop">返回顶部</Option>
        </Select>
      </div>
      <div className={styles.contentBox}>
        {
          curType === 'link' &&
          <>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>链接地址<Tooltip
                title="如果输入第三方链接, 开头最好为http(s),否则将默认以https协议跳转"><QuestionCircleFilled/></Tooltip>: </span>
              {/* <Input defaultValue={content} onChange={(e) => onFormItemChange(e, 'content')} /> */}
              <Select
                showSearch
                style={{width: '100%'}}
                placeholder="请选择链接或者输入自定义链接"
                optionFilterProp="children"
                onChange={handleSaveEditor}
                onFocus={onFocus}
                onSearch={debounce(onSearch, 300)}
                defaultValue={content}
              >
                {
                  myPage.map((item: ItemProps, i: number) => <Option value={item.t} key={i}>{item.n}</Option>)
                }
              </Select>
            </div>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>参数: </span>
              {/* 代码段 */}
              <UnControlled
                className={styles.codeWrap}
                value={params}
                options={{
                  mode: 'javascript',
                  theme: 'material',
                  lineNumbers: true,
                }}
                onChange={handleParamChange}
              />
            </div>
            <p style={{marginLeft: "100px", color: 'red'}}>如需绑定表单动态参数, 请输入表单字段, 具体案例可查看<a
              href="http://h5.dooring.cn/uploads/vd_1780c318893.png" target="_blank">指引</a></p>
          </>
        }
        {
          curType === 'modal' &&
          <>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>弹窗标题: </span>
              <Input defaultValue={title} onChange={(e) => onFormItemChange(e, 'title')}/>
            </div>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>弹窗宽度: </span>
              <InputNumber defaultValue={width} onChange={(v) => onFormItemCustomChange(v, 'width')}
                           style={{width: '100%'}}/>
            </div>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>弹窗高度: </span>
              <InputNumber defaultValue={height} onChange={(v) => onFormItemCustomChange(v, 'height')}
                           style={{width: '100%'}}/>
            </div>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>确认按钮文本: </span>
              <Input defaultValue={okText} onChange={(e) => onFormItemChange(e, 'okText')}/>
            </div>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>确认按钮颜色: </span>
              <Color value={btnColor} onChange={(e) => onFormItemCustomChange(e, 'btnColor')}/>
            </div>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>取消按钮文本: </span>
              <Input defaultValue={cancelText} onChange={(e) => onFormItemChange(e, 'cancelText')}/>
            </div>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>确定跳转地址: </span>
              <Input defaultValue={cancelText} onChange={(e) => onFormItemChange(e, 'onOk')}/>
            </div>
            <div className={styles.formItem} style={{alignItems: 'flex-start'}}>
              <span className={styles.formLabel}>弹窗内容: </span>
              {/* 富文本 */}
              <div style={{width: '100%'}}><XEditor value={content} onChange={handleSaveEditor}/></div>
            </div>
          </>
        }
        {
          curType === 'code' &&
          <>
            <div className={styles.formItem}>
              <span className={styles.formLabel}>自定义代码: </span>
              {/* 代码段 */}
              <UnControlled
                className={styles.codeWrap}
                value={content}
                options={{
                  mode: 'javascript',
                  theme: 'material',
                  lineNumbers: true,
                }}
                onChange={handleCodeChange}
              />
            </div>
          </>
        }
        {
          curType === 'phone' &&
          <div className={styles.formItem}>
            <span className={styles.formLabel}>手机号: </span>
            <Input defaultValue={content} onChange={(e) => onFormItemChange(e, 'content')}/>
          </div>
        }
      </div>
    </Modal>

  </div>
}

export default memo(InteractionDataComponent)

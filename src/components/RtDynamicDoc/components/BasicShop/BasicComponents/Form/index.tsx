import {memo, useCallback, useState} from 'react';
import {Button} from 'zarm';
import BaseForm from './BaseForm';
import Modal from '../XButton/Modal';
import req from '../../../../utils/req';
import {history} from 'umi';
import {urlencode, unParams} from '../../../../utils/tool';
import {IFormConfig} from './schema';
import styles from './index.less';

const FormComponent = (props: IFormConfig) => {
  const {
    cpName,
    layout,
    title,
    bgColor,
    fontSize,
    titColor,
    titWeight,
    btnText,
    btnColor,
    btnTextColor,
    api,
    formControls,
    vaildExist,
    showDetail,
    pageId,
    interaction = {
      type: '',
      content: '',
      title: '',
      width: 300,
      height: 300,
      okText: '',
      cancelText: '',
      btnColor: '',
      onOk: ''
    },
  } = props;

  const {type, content, params} = interaction;

  const [visible, setVisible] = useState(false);

  const formData: Record<string, any> = {};
  formControls.forEach(item => {
    if (item.type !== 'MyTextTip') {
      formData[item.label] = ''
    }
  })

  const handleChange = useCallback(
    (item, v) => {
      if (item.options) {
        formData[item.label] = v;
        return;
      }
      formData[item.label] = v;
    },
    [formData],
  )

  const handleClose = () => {
    setVisible(false);
  }

  const handleSubmit = () => {
    let isPass = formControls.every(item => item.isRequire ? !!formData[item.label] : true);
    let urlParmas = unParams(window.location.search);
    if (isPass) {
      if (api) {
        fetch(api, {
          body: JSON.stringify(formData),
          cache: 'no-cache',
          headers: {
            'content-type': 'application/json',
          },
          method: 'POST',
          mode: 'cors',
        }).then(res => {
          if (type === 'link') {
            // 解析参数
            let isPre = content.indexOf('?') < 0;
            let query = {dr: Date.now(), from: urlParmas.tid};
            try {
              query = params ? {...JSON.parse(params), ...query} : query;
            } catch (err) {
              console.log(err)
            }

            // 跳转
            if (content.indexOf('http') > -1 || content.indexOf('.') > -1) {
              window.location.href = (content.indexOf('http') > -1 ? content : `https://${content}`) + urlencode({
                ...query,
                tid: urlParmas.tid
              }, isPre);
              return
            }

            history.push(`/m?tid=${content || urlParmas.tid}&${urlencode(query)}`);
          } else if (type === 'modal') {
            setVisible(true);
          } else if (type === 'code') {
            eval(content);
          } else if (type === 'phone') {
            window.location.href = 'tel://' + content;
          }
        });
      } else {
        // sdk相关
        const sdk_form_api = window.sdkOpt && window.sdkOpt.isOpen && window.sdkOpt.formApi
        if (sdk_form_api) {
          fetch(sdk_form_api, {
            body: JSON.stringify(formData),
            cache: 'no-cache',
            headers: {
              'content-type': 'application/json',
            },
            method: 'POST',
            mode: 'cors',
          });
          return
        }

        // 如果开启了登录验证(即从库中查询数据存在性)
        if (vaildExist) {
          const {from, vd = (params ? JSON.parse(params).vd : '')} = urlParmas;
          const vdList = vd.split(',');
          const vdObj: any = {};
          vdList.forEach((item: string) => {
            vdObj[item] = formData[item];
          })
          req.get('/vip/h5/form/vaildUserForm', {params: {from: pageId ? pageId : from, formData}}).then(res => {
            if (type === 'link') {
              // 解析参数
              let isPre = content.indexOf('?') < 0;
              let query = {dr: Date.now(), from: urlParmas.tid};
              try {
                query = params ? {...JSON.parse(params), ...query} : query;
                localStorage.setItem('uToken', JSON.stringify(formData));
                localStorage.setItem('field', JSON.stringify(vdObj));
              } catch (err) {
                console.log(err)
              }

              // 跳转
              if (content.indexOf('http') > -1) {
                window.location.href = content + urlencode(query, isPre);
                return
              }

              history.push(`/m?tid=${content}&${urlencode(query)}`);
            } else if (type === 'modal') {
              setVisible(true);
            } else if (type === 'code') {
              eval(content);
            }
          })
          return
        }

        // 携带登录后的用户关联字段
        let fields = JSON.parse(localStorage.getItem('field') || '{}');
        req.post(`/vip/h5/form/post${location.search}`, {...fields, ...formData}).then(res => {
          // 如果开启了跳转详情页, 则优先执行跳转详情页逻辑
          if (showDetail) {
            history.push(`/fdetail?tid=${urlParmas.tid}&${urlencode(fields)}`)
            return
          }

          if (type === 'link') {
            // 解析参数
            let isPre = content.indexOf('?') < 0;
            let query = {dr: Date.now(), from: urlParmas.tid};
            try {
              query = params ? {...JSON.parse(params), ...query} : query;
            } catch (err) {
              console.log(err)
            }

            // 跳转
            if (content.indexOf('http') > -1 || content.indexOf('.') > -1) {
              window.location.href = (content.indexOf('http') > -1 ? content : `https://${content}`) + urlencode({
                ...query,
                tid: urlParmas.tid
              }, isPre);
              return
            }

            history.push(`/m?tid=${content || urlParmas.tid}&${urlencode(query)}`);
          } else if (type === 'modal') {
            setVisible(true);
          } else if (type === 'code') {
            eval(content);
          } else if (type === 'phone') {
            window.location.href = 'tel://' + content;
          }
        })
      }
    } else {
      alert('请将表单填写完整')
    }
  }

  const isEditorPage = window.location.pathname.indexOf('editor') > -1

  return (
    <div className={styles.formWrap}
         style={{backgroundColor: bgColor, pointerEvents: isEditorPage ? 'none' : 'initial'}}>
      {title && (
        <div className={styles.title} style={{fontSize, fontWeight: +titWeight, color: titColor}}>
          {title}
        </div>
      )}
      <div className={styles.formContent}>
        {formControls.map(item => {
          const FormItem = BaseForm[item.type];
          return <div style={{position: 'relative'}} key={item.id}>
            {item.isRequire && <i style={{
              display: 'inline-block',
              color: 'red',
              top: '2px',
              left: '10px',
              position: 'absolute',
              zIndex: 10
            }}>*</i>}
            <FormItem onChange={handleChange.bind(this, item)} {...item} layout={layout}/>
          </div>;
        })}
        <div style={{textAlign: 'center', padding: '16px 0'}}>
          <Button
            theme="primary"
            size="sm"
            block
            onClick={handleSubmit}
            style={{backgroundColor: btnColor, borderColor: btnColor, color: btnTextColor}}
          >
            {btnText || '提交'}
          </Button>
        </div>
      </div>
      <Modal
        visible={visible}
        onClose={handleClose}
        title={interaction && interaction.title}
        width={interaction.width}
        height={interaction.height}
        okText={interaction.okText}
        cancelText={interaction.cancelText}
        onOk={interaction.onOk}
        btnColor={interaction.btnColor}
      >
        <div dangerouslySetInnerHTML={{__html: content}}></div>
      </Modal>
    </div>
  );
};

export default memo(FormComponent);

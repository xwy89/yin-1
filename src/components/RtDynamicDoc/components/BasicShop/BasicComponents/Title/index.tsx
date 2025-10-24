import { memo, useState, useRef } from 'react'
import { ITextConfig } from './schema';
import Modal from '../XButton/Modal';
import ani from '../animate.css';
import { history } from 'umi';
import { _gaw } from '../../../../utils/tool';
import classnames from 'classnames';
import styles from './index.less';

const TextCp = memo((props: ITextConfig) => {
  const {
    cpName,
    align,
    text,
    color,
    size,
    bgColor,
    padding,
    radius,
    animation,
    animationTurn,
    delay,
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
  const { type, content } = interaction;
  const [visible, setVisible] = useState(false);
  const [isEditable, setEditable] = useState(false);
  const textRef = useRef<any>(null);
  const isEditorPage = window.location.pathname.indexOf('editor') > -1

  const handleClick = () => {
    if(isEditorPage) {
      return
    }
    if(type === 'link') {
      if(content.indexOf('http') > -1 || content.indexOf('.') > -1) {
        window.location.href = content.indexOf('http') > -1 ? content : `https://${content}`;
        return
      }
      content && history.push(`?tid=${content}`);
    }else if(type === 'modal') {
      setVisible(true);
    }else if(type === 'code') {
      eval(content);
    }else if(type === 'phone') {
      window.location.href = 'tel://' + content;
    }
  }

  const handleDoubleClick = () => {
    if(!isEditorPage) {
      return
    }
    setEditable(true);
    setTimeout(() => {
      textRef.current.focus();
      textRef.current.value = text;
    }, 30)
  }

  const handleSaveText = () => {
    window.handleTextUpdate(textRef.current.value)
    setEditable(false)
  }

  const handleClose = () => {
    setVisible(false);
  }

  const createTitle = (tag: 'h1' | 'h2' | 'h3', text: string) => {
    const titleMap = {
      h1: <h1 style={{color}}>{ text }</h1>,
      h2: <h2 style={{color}}>{ text }</h2>,
      h3: <h3 style={{color}}>{ text }</h3>
    }
    return titleMap[tag]
  }

  return (
    <>
      <div
        className={classnames(styles.title, animation !== 'none' && ani[`animate__${animation}`])}
        style={{
          color,
          textAlign: align,
          textAlignLast: align,
          backgroundColor: bgColor,
          padding,
          borderRadius: radius,
          animationIterationCount: animationTurn,
          animationDelay: delay + 's'
        }} onClick={handleClick} onDoubleClick={handleDoubleClick}>
        { createTitle(size, text) }
        { isEditable && <input ref={textRef} style={{
          border: 'none',
          position: 'absolute',
          top: 0,
          left: 0,
          fontSize: size === 'h1' ? '2em' : size === 'h2' ? '1.5em' : '1.17em',
          fontWeight: 500,
          width: '100%',
          height: '100%',
          textAlign: 'center',
          color: 'rgba(60,60,60,1)'
        }} onBlur={handleSaveText} />}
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
            <div dangerouslySetInnerHTML = {{ __html: content }}></div>
        </Modal>
    </>
  );
});
export default TextCp;

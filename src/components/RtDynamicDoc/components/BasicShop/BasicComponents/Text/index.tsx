import React, { memo, useState, useRef } from 'react'
import { ITextConfig } from './schema';
import Modal from '../XButton/Modal';
import { cpClick, isEditorPage } from '../../../../utils/cpTool';
import ani from '../animate.css';
import { _gaw } from '../../../../utils/tool';
import classnames from 'classnames';

const TextCp = memo((props: ITextConfig) => {
  const {
    cpName,
    align,
    text,
    fontSize,
    color,
    lineHeight,
    fontWeight,
    fontStyle,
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

  const handleClick = () => {
    cpClick(type, content, () => {
      setVisible(true)
    })
  }

  const handleDoubleClick = () => {
    if(!isEditorPage()) {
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

  return (
    <>
      <div
        className={classnames('dooring-text', animation !== 'none' && ani[`animate__${animation}`])}
        style={{
          color,
          textAlign: align,
          textAlignLast: align,
          fontSize: _gaw(fontSize),
          lineHeight,
          fontWeight: +fontWeight,
          backgroundColor: bgColor,
          padding,
          textDecoration: fontStyle,
          borderRadius: radius,
          animationIterationCount: animationTurn,
          animationDelay: delay + 's'
        }} onClick={handleClick} onDoubleClick={handleDoubleClick}>
        <span dangerouslySetInnerHTML = {{ __html: text.replace(/ /g, "&nbsp;") }}></span>
        { isEditable && <input ref={textRef} style={{
          border: 'none',
          position: 'absolute',
          top: 0,
          left: 0,
          fontSize,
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

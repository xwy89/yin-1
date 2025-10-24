import React, { memo, useState } from 'react';
import ReactDOM from 'react-dom';
import classnames from 'classnames';
import Lazyload from 'react-lazyload';
import Modal from '../XButton/Modal';
import { history } from 'umi';
import ani from '../animate.css';
import { IImageConfig } from './schema';

const Image = memo((props: IImageConfig) => {
  const {
    cpName,
    imgUrl,
    round = 0,
    viewImage,
    fullFrame,
    interaction = {
      type: '',
      content: '',
      title: '',
      width: 300,
      height: 300,
      okText: '',
      cancelText: '',
      btnColor: '',
      onOk: '',
    },
    animation,
    animationTurn,
    delay,
  } = props;

  const { type, content } = interaction;
  const [visible, setVisible] = useState(false);
  const [imgMaskVisible, setImgMaskVisible] = useState(false);

  const handleClose = () => {
    setVisible(false);
  };

  const isEditorPage = window.location.pathname.indexOf('editor') > -1;
  const img =
    (imgUrl[0] && imgUrl[0].url) ||
    'https://www.yqage.com/cdn/img/image%402x.png';

  const handleClick = () => {
    if (isEditorPage) return;
    if (type === 'link') {
      if (content.indexOf('http') > -1 || content.indexOf('.') > -1) {
        window.location.href =
          content.indexOf('http') > -1 ? content : `https://${content}`;
        return;
      }
      content && history.push(`?tid=${content}`);
    } else if (type === 'modal') {
      setVisible(true);
    } else if (type === 'code') {
      eval(content);
    } else if (viewImage && !imgMaskVisible) {
      setImgMaskVisible(true);
    }
  };

  const maskDom = ReactDOM.createPortal(
    <div
      style={{
        position: 'fixed',
        zIndex: 99999,
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'auto',
        background: 'rgba(0,0,0,.6)',
      }}
      onClick={() => setImgMaskVisible(false)}
    >
      <img src={img} alt="" style={{ width: '96%' }} />
    </div>,
    document.body,
  );

  return (
    <>
      <div
        style={{
          borderRadius: round,
          width: '100%',
          height: '100%',
          textAlign: 'center',
          overflow: 'hidden',
          position: 'relative',
          pointerEvents: isEditorPage ? 'none' : 'fill',
          animationIterationCount: animationTurn,
          animationDelay: delay + 's',
        }}
        className={classnames(
          animation !== 'none' && ani[`animate__${animation}`],
        )}
        onClick={handleClick}
      >
        <Lazyload height={100} offset={10} overflow={true}>
          <img
            src={img}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              borderRadius: round,
              pointerEvents: 'all',
            }}
            draggable="false"
          />
        </Lazyload>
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
        <div dangerouslySetInnerHTML={{ __html: content }}></div>
      </Modal>
      {imgMaskVisible && maskDom}
    </>
  );
});

export default Image;

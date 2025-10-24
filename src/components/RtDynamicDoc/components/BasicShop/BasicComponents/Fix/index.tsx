import { memo, useState } from 'react'
import { ITextConfig } from './schema';
import Modal from '../XButton/Modal';
import ani from '../animate.css';
import { _gaw } from '../../../../utils/tool';
import { cpClick, isEditorPage } from '../../../../utils/cpTool';
import classnames from 'classnames';

const FixCp = memo((props: ITextConfig) => {
  const {
    cpName,
    width,
    height,
    align,
    text,
    fontSize,
    color,
    fontWeight,
    imgUrl,
    bgColor,
    shadowWidth,
    radius,
    animation,
    animationTurn,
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
  const img = imgUrl && imgUrl[0] && imgUrl[0].url;

  const handleClick = () => {
    cpClick(type, content, () => {
      setVisible(true)
    })
  }

  const handleClose = () => {
    setVisible(false);
  }

  return (
    <>
      <div style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div
          className={classnames(animation !== 'none' && ani[`animate__${animation}`])}
          style={{
            width,
            height,
            lineHeight: height + 'px',
            color,
            textAlign: align,
            fontSize: _gaw(fontSize),
            fontWeight: +fontWeight,
            backgroundColor: bgColor,
            backgroundImage: `url(${img})`,
            backgroundSize: 'contain',
            borderRadius: radius,
            boxShadow: `0 0 ${shadowWidth}px ${bgColor}`,
            animationIterationCount: animationTurn,
            pointerEvents: isEditorPage() ? 'none' : 'fill',
            cursor: 'pointer'
          }} onClick={handleClick}>
          {text}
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
            <div dangerouslySetInnerHTML = {{ __html: content }}></div>
        </Modal>
    </>
  );
});
export default FixCp;

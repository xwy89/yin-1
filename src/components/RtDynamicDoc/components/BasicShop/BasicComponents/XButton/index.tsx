import {memo, useState} from 'react';
import Modal from './Modal';
import classnames from 'classnames';
import {_gaw} from '../../../../utils/tool';
import {cpClick} from '../../../../utils/cpTool';
import styles from './index.less';
import ani from '../animate.css';
import {IButtonConfig} from './schema';

const XButton = memo((props: IButtonConfig) => {
  const {
    cpName,
    id,
    bgColor,
    round,
    marginTop,
    padding = [],
    text,
    width,
    fontSize,
    color,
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
    }
  } = props

  const {type, content} = interaction;

  const [visible, setVisible] = useState(false);

  const handleClick = () => {
    cpClick(type, content, () => {
      setVisible(true)
    })
  }

  const handleClose = () => {
    setVisible(false);
  }

  return <div style={{textAlign: 'center', padding: '6px', marginTop}}>
    <div
      className={classnames(styles.btn, animation !== 'none' && ani[`animate__${animation}`])}
      style={{
        backgroundColor: bgColor,
        borderRadius: round,
        width: _gaw(width),
        padding: `${padding[0]}px ${padding[1]}px`,
        animationIterationCount: animationTurn,
        animationDelay: delay + 's',
        fontSize: _gaw(fontSize),
        color
      }}
      onClick={handleClick}
    >
      {text}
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
})
export default XButton;

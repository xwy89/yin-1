import React, { memo, ReactNode } from 'react'
import ReactDOM from 'react-dom'
import styles from './index.less'

interface IProps {
    visible: boolean;
    width: number;
    height: number;
    title?: string;
    okText?: string;
    cancelText?: string;
    btnColor?: string;
    onOk?: string;
    onClose?: () => void;
    children: ReactNode;
}

const Modal = (props: IProps) => {
    const { visible, title, children, onClose, height, width, okText, cancelText, onOk, btnColor } = props;
    const handleOk = () => {
        onOk && (location.href = onOk)
    }

    const handleCancel = () => {
        onClose && onClose()
    }

    const childDom = <div className={styles.modalWrap}>
                        <div className={styles.modalMask}></div>
                        <div className={styles.modal} style={{width: width + 'px', height: height + 'px'}}>
                            <span className={styles.closeBtn} onClick={onClose}>x</span>
                            <div className={styles.modalTit}>{ title }</div>
                            <div style={{maxHeight: height - 120, overflow: 'auto'}}> { children } </div>
                            {
                                (!!okText || !!cancelText) &&
                                <div className={styles.footer}>
                                    <div className={styles.btn} onClick={handleOk} style={{backgroundColor: btnColor}}>{ okText || '确认' }</div>
                                    <div className={styles.btn} onClick={handleCancel}>{ cancelText || '取消' }</div>
                                </div>
                            }
                        </div>
                    </div>;

    return visible ? ReactDOM.createPortal(childDom, document.body) : null
}

export default memo(Modal)

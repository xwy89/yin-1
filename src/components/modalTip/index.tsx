import React, { forwardRef, useImperativeHandle, useState } from "react"
import { Modal } from "antd";
import styles from "./index.less"


const deletePlanModal: React.FC<{ title: any, planNameContent: any, modalOpen: any, onModalCancel: any, iconPic: any, footer: any}> = forwardRef(({ title, planNameContent, modalOpen, onModalCancel, iconPic, footer}, ref) => {
    const handleCancel = () => {
        onModalCancel()
    }

    return (
        <>
           <Modal title={
            [<div className={styles.head}> 
             {/* <span className={styles.pic}></span> */}
             <span className={styles.txt}>{title}</span></div>]
           } open={modalOpen} onCancel={handleCancel} okText={'确认'} maskClosable={false}
            footer={footer ? footer : null}
           >
            <div style={{display: 'flex'}}>
                <img className={styles[iconPic]} ></img> 
                <div>{planNameContent}</div>
            </div>
           </Modal>
        </>
    )


})

export default deletePlanModal;
import {useEffect, useState} from "react";
import ClassNames from "classnames";
import {Image, Modal} from "antd";
import "./index.less"

const RtModalNotFoot = (
  props: any
) => {
  const {title,open,onOk,onCancel,okButtonProps, wrapClassName, ...restProps} = props;
  const [isBig, setIsBig] = useState(false);
  useEffect(() => {
    setIsBig(false)
  }, [open]);
  // let showBig =
  //   isBig?<span style={{background: `url(${require('@/assets/img/smart.png')}) top 50% left 50% no-repeat`,height:"100%",width:"100%",padding: "50%"}} onClick={(e)=>{
  //       e.stopPropagation();
  //       setIsBig(!isBig)
  //     }
  //     }></span>:
  //     <span style={{background: `url(${require('@/assets/img/big.png')}) top 50% left 50% no-repeat`,height:"100%",width:"100%",padding: "50%"}} onClick={(e)=>{
  //       e.stopPropagation();
  //       setIsBig(!isBig)
  //     }
  //     }></span>
  return (
    <Modal
      wrapClassName={ClassNames("rt-modal-not-foot", wrapClassName)}
      title={title}
      zIndex={100}
      centered
      destroyOnClose={true}
      // closeIcon={showBig}
      open={open}
      onOk={onOk}
      onCancel={onCancel}
      okButtonProps={okButtonProps}
      width={isBig?"100%":"80%"}
      style={{height: isBig?"100%":"80%"}}
      maskClosable={false}
      {...restProps}
    >
      {props.children}
    </Modal>
  );
};

export {RtModalNotFoot}

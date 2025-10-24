import {Modal} from "antd";
import {ExclamationCircleOutlined} from "@ant-design/icons";

export function RtConfirm(content: any, okfun: any, canFun: any = null, title: string = '提示') {
  Modal.confirm({
    title: title,
    icon: <ExclamationCircleOutlined/>,
    content: content,
    onOk() {
      okfun()
    },
    onCancel() {
      canFun ? canFun() : null
    },
  });
}


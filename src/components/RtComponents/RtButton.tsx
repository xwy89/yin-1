import styles from './index.less';

import { SearchOutlined, ReloadOutlined, DownloadOutlined, PlusCircleOutlined, PrinterOutlined, OrderedListOutlined } from '@ant-design/icons';
import { Button ,Tooltip} from "antd";
import { RtIcon } from "@/components/RtComponents/RtIcon"
import Icon from '@ant-design/icons';
import type { CustomIconComponentProps } from '@ant-design/icons/lib/components/Icon';
const RtSearchBtn = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <Button type="primary"
      className={styles.rtSearchBtn}
      icon={<SearchOutlined />}
      onClick={onClick} {...others}>{title ? title : '查 询'}</Button>
  )
}

const RtResetBtn = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <Button className={styles.RtResetBtn}
      icon={<ReloadOutlined />}
      onClick={onClick} {...others}>{title ? title : '重 置'}</Button>
  )
}

const RtAddBtn = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <Button type="primary"
      className={styles.RtResetBtn}
      icon={<PlusCircleOutlined />}
      onClick={onClick}
      ghost {...others}>{title ? title : '新 增'}</Button>
  )
}

const RtDownBtn = (props: any) => {
  const { title, onClick, ...others } = props;
  return (
    <Button type="primary"
      className={styles.RtResetBtn}
      icon={<DownloadOutlined />}
      onClick={onClick}
      ghost {...others}>{title ? title : '下 载'}</Button>
  )
}

const RtLineAddBtn = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <a onClick={onClick} {...others}><RtIcon type="icon-xinzeng" />{title ? title : '新增'}</a>

  )
}


const RtLineViewBtn = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <a  style={{ color: "#466dfa" }} onClick={onClick} {...others}><RtIcon type="icon-chakan" />{title ? title : '查看'}</a>

  )
}

const RtLineEditBtn = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <a onClick={onClick} {...others}><RtIcon type="icon-xiugai" />{title ? title : '修改'}</a>
  )
}

const RtLineDeleteBtn = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <a onClick={onClick} style={{ color: "#ff4d4f" }} {...others}><RtIcon
      type="icon-shanchu" />{props.title ? props.title : '删除'}
    </a>
  )
}

const RtLineCommBtn = (props: any) => {
  const { onClick, type, style, title, ...others } = props;
  return (
    <a onClick={onClick} style={style ? style : null} {...others}>
      <RtIcon type={type} />{title ? title : '按钮'}
    </a>
  )
}
const RtBatchExportBtn = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <Button type="primary"
      className={styles.className}
      icon={<DownloadOutlined />}
      onClick={onClick}
      ghost {...others}>{title ? title : '批量导出'}</Button>
  )
}

const RtCommonBtn = (props: any) => {
  const { icon, type, title, onClick, ...others } = props;
  return (
    <Button type={type ? type : 'primary'}
      className={styles.RtResetBtn}
      icon={<RtIcon type={icon} />}
      onClick={onClick}
      ghost {...others}>{title ? title : '按 钮'}</Button>
  )
}

const RtPrintBtn = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <Button type="primary"
      icon={<PrinterOutlined />}
      onClick={props.onClick}
      ghost {...others}>{props.title ? props.title : '打印'}</Button>
  )
}

//  ----------------------------------
const RtCaseButton = (props) => {
  const { title, onClick, type, ...others } = props;
  return (
    <Button
      className={styles[type]}
      icon={<OrderedListOutlined />}
      onClick={onClick} {...others}></Button>
  )
}

const RtFoldButton = (props) => {
  const { title, onClick, ...others } = props;
  return (
    <Button type="text"
      icon={<DoubleRightOutlined />}
      onClick={onClick} {...others}></Button>
  )
}
const RtAddButton = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <Button type="primary"
      icon={<PlusOutlined />}
      onClick={onClick}
      ghost {...others}>{title ? title : '新 增'}</Button>
  )
}
const RtExportButton = (
  props: any
) => {
  const { title, onClick, ...others } = props;
  return (
    <Button type="primary"
      icon={<DownloadOutlined />}
      onClick={onClick}
      ghost {...others}>{title ? title : '批量导出'}</Button>
  )
}

const RtModeButton = (props) => {
  const { title, onClick, ...others } = props;
  return (
    <Button type="text"
      icon={<OrderedListOutlined />}
      onClick={onClick} {...others}></Button>
  )
}

const LooktSvg = () => (

  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.99941 16.25C6.94379 16.25 4.21775 14.3217 1.82733 10.5546C1.72197 10.3888 1.66602 10.1964 1.66602 10C1.66602 9.80357 1.72197 9.6112 1.82733 9.44542C4.21775 5.67833 6.94379 3.75 9.99941 3.75C13.055 3.75 15.7811 5.67833 18.1715 9.44542C18.2769 9.6112 18.3328 9.80357 18.3328 10C18.3328 10.1964 18.2769 10.3888 18.1715 10.5546C15.7811 14.3217 13.055 16.25 9.99941 16.25ZM9.99941 5C7.46983 5 5.12712 6.63771 2.96587 10C5.12712 13.3623 7.46983 15 9.99941 15C12.529 15 14.8717 13.3623 17.033 10C14.8717 6.63771 12.529 5 9.99941 5ZM9.99941 12.9167C8.37421 12.9167 7.05671 11.6108 7.05671 10C7.05671 8.38917 8.37421 7.08333 9.99941 7.08333C11.6246 7.08333 12.9421 8.38917 12.9421 10C12.9421 11.6108 11.6246 12.9167 9.99941 12.9167ZM9.99941 11.6667C10.9282 11.6667 11.6811 10.9204 11.6811 10C11.6811 9.07958 10.9282 8.33333 9.99941 8.33333C9.07066 8.33333 8.31775 9.07958 8.31775 10C8.31775 10.9204 9.07066 11.6667 9.99941 11.6667Z" fill="#5178FF" />
  </svg>


);
const LookIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={LooktSvg} {...props} />
);

const RtLookButton = (
  props: any
) => {
  const { onClick, ...others } = props;
  return (
    <Tooltip title="查看"  color={"#fff"} overlayInnerStyle={{color:"#122C4B"}}>
    <Button
      icon={<LookIcon />}
      onClick={onClick}
      ghost {...others} />
  </Tooltip>

  )
}

export {
  RtBatchExportBtn,
  RtSearchBtn,
  RtResetBtn,
  RtAddBtn,
  RtDownBtn,
  RtLineAddBtn,
  RtLineEditBtn,
  RtLineDeleteBtn,
  RtLineViewBtn,
  RtLineCommBtn,
  RtCommonBtn,
  RtPrintBtn,
  RtFoldButton,
  RtAddButton,
  RtExportButton,
  RtModeButton,
  RtCaseButton,
  RtLookButton
}

import React, {
  useRef,
  useState,
  useCallback,
  useEffect,
  memo,
} from 'react';
import {
  Button,
  Popover,
  Modal,
  Tooltip,
} from 'antd';
import {
  CopyOutlined,
  EyeOutlined,
  DeleteOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import {useIntl} from 'umi';
import {saveAs} from 'file-saver';
import ModalTpl from '../ModalTpl';
import {IsPC} from '../../utils/tool';

import styles from './index.less';
import PreviewPage from "@/components/RtDynamicDoc/preview";

const isPc = IsPC();
const HeaderComponent = memo(props => {
  const {
    pointData,
    clearData,
    importTpl,
    pageConfig,
  } = props;
  const [showModalTpl, setShowModalTpl] = useState(false);
  const [saveH5Link, setSaveH5Link] = useState('');
  const [myPage, setMyPage] = useState([]);
  const [showAppModal, setShowAppModal] = useState(false);
  const intl = useIntl();

  const marginRight = isPc ? 3 : -3;

  const toPreview2 = () => {
    console.log(pointData)
    localStorage.setItem('pointData', JSON.stringify(pointData));
    setShowAppModal(true)
  }

  const toPreview = () => {
    localStorage.setItem('pointData', JSON.stringify(pointData));

    function DPR() { // 获取设备dpi
      if (window.devicePixelRatio && window.devicePixelRatio > 1) {
        return window.devicePixelRatio;
      }
      return 1;
    }

    let content = document.getElementById("js_canvas")
    // 条件判断是否打印
    if (!content) {
      alert("打印失败，请重新操作")
      return false
    }
    // 开始打印
    console.log(content)
    // 获取像素比
    const scaleBy = DPR();

    // 592.28, 841.89
    var contentWidth = parseInt(592.28, 10);
    var contentHeight = parseInt(841.89, 10);

    console.log(scaleBy)
    console.log(contentWidth)
    console.log(contentHeight)
    var canvas = document.createElement("canvas")
    canvas.width = contentWidth / 2 * scaleBy;
    canvas.height = contentHeight / 2 * scaleBy;

    // 设定 canvas css宽高为 DOM 节点宽高
    canvas.style.width = `${contentWidth / 2}px`;
    canvas.style.height = `${contentHeight / 2}px`;

    var context = canvas.getContext("2d");
    context.scale(scaleBy, scaleBy);

    html2canvas(content, {
      allowTaint: true,
      scale: window.devicePixelRatio * 3  // 提升画面质量，但是会增加文件大小
    }).then(function (canvas) {
      var pdfWidth = canvas.width;
      var pdfHeight = canvas.height;
      var pageHeight = pdfWidth / 592.28 * 841.89;
      var leftHeight = pdfHeight;
      var position = 0;
      var imgWidth = 595.28;
      var imgHeight = 595.28 / pdfWidth * pdfHeight;
      var pageData = canvas.toDataURL("img/jpeg", 1.0);
      var pdf = new jsPDF('', 'pt', 'a4');
      // 判断打印dom高度是否需要分页，如果需要进行分页处理
      if (leftHeight < pageHeight) {
        pdf.addImage(pageData, "JPEG", 0, 0, imgWidth, imgHeight)
      } else {
        while (leftHeight > 0) {
          pdf.addImage(pageData, "JPEG", 0, position, imgWidth, imgHeight)
          leftHeight -= pageHeight
          position -= 841.89
          if (leftHeight > 0) {
            pdf.addPage()
          }
        }
      }
      pdf.save("案例.pdf")
    })

  };

  const pageConfigData = useRef({...pageConfig});

  useEffect(() => {
    pageConfigData.current = {...pageConfig};
  }, [pageConfig]);


  const onFocus = () => {
    const myPage = localStorage.getItem('myPage') || '[]';
    setMyPage(JSON.parse(myPage));
  };

  const downLoadJson = () => {
    const json = pointData.map(v => ({
      ...v,
      item: {
        config: v.item.config,
        h: v.item.h,
        type: v.item.type,
        category: v.item.category,
      },
    }));
    const config = {tpl: json, pageConfig};
    const jsonStr = JSON.stringify(config);
    const blob = new Blob([jsonStr], {type: 'text/plain;charset=utf-8'});
    saveAs(blob, 'template.json');
  };

  const handleSelectTpl = data => {
    importTpl && importTpl(data);
  };

  const saveContent = useCallback(() => {
    return <div>
      {!pageConfig.title && (
        <div>
          保存前请先在右侧页面设置中填写<a>合同标题</a>
        </div>
      )}
    </div>
  }, [saveH5Link]);

  const savePage = () => {

  };

  const handleCloseModalTpl = () => {
    setShowModalTpl(false);
  };

  const deleteAll = () => {
    Modal.confirm({
      title: '确认清空画布?',
      okText: '确认',
      cancelText: '取消',
      onOk() {
        clearData();
      },
    });
  };
  useEffect(() => {
    // 初始化页面数据
    onFocus();
  }, []);

  // 关闭前拦截提示
  useEffect(() => {
    // window.onbeforeunload = function () {
    //   return '您确定要离开吗？';
    // };
    // window.onunload = function () {
    //   return '您确定要离开吗？';
    // };
  }, []);


  return (
    <div className={styles.header}>
      <div className={styles.controlArea}>
        <Tooltip placement="bottom" title='保存合同'>
          <Popover
            placement="bottom"
            title={null}
            content={saveContent}
            trigger="click">
            <Button
              type="link"
              style={{marginRight}}
              onClick={savePage}
              disabled={!pointData.length}>
              <SaveOutlined/> 保存
            </Button>
          </Popover>
        </Tooltip>

        <Tooltip placement="bottom" title={intl.formatMessage({id: 'dr.downloadJson'})}>
          <Button
            type="link"
            style={{marginRight}}
            title="下载json文件"
            onClick={downLoadJson}
            disabled={!pointData.length}>
            <CopyOutlined/>{' '}
            下载json文件
          </Button>
        </Tooltip>


        <Tooltip placement="bottom" title='清空'>
          <Button
            type="link"
            style={{marginRight}}
            title="清空"
            onClick={deleteAll}
            disabled={!pointData.length}>
            <DeleteOutlined/>清空</Button>
        </Tooltip>

        <Button
          type="link"
          style={{marginRight}}
          onClick={toPreview}
          disabled={!pointData.length}
          title="预览">
          <EyeOutlined/> {intl.formatMessage({id: 'dr.preview'})}
        </Button>


        <Button
          type="link"
          style={{marginRight}}
          onClick={toPreview2}
          disabled={!pointData.length}
          title="预览">
          <EyeOutlined/> {intl.formatMessage({id: 'dr.preview'})}
        </Button>
      </div>

      {showModalTpl && (
        <ModalTpl
          showModalTpl={showModalTpl}
          onCloseModalTpl={handleCloseModalTpl}
          onSelectTpl={handleSelectTpl}
        />
      )}
      <Modal
        className="ht-modal"
        title="合同预览"
        visible={showAppModal}
        width={592.28 + 48}
        onCancel={() => setShowAppModal(false)}>
        {showAppModal ? <PreviewPage location=''/> : null}
      </Modal>
    </div>
  );
});

export default HeaderComponent;

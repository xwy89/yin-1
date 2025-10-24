import React, {
  CSSProperties,
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import domtoimage from 'dom-to-image';
import ViewRender from './components/ViewRender';
import {useGetScrollBarWidth} from './utils/tool';
import {LocationDescriptorObject} from 'history-with-query';
import {Button, Col, Row} from 'antd';
import {EyeOutlined} from "@ant-design/icons";
// import html2canvas from 'html2canvas';
import jsPDF from "jspdf";

interface PreviewPageProps {
  location: LocationDescriptorObject;
}

interface PointDataItem {
  id: string;
  item: Record<string, any>;
  point: Record<string, any>;
}

const PreviewPage = memo((props: PreviewPageProps) => {
  const [pointData, setPointData] = useState(() => {
    let pointDataStr = localStorage.getItem('pointData');
    let points;

    try {
      points = JSON.parse(pointDataStr!) || [];
    } catch (err) {
      points = [];
    }
    return points.map((item: PointDataItem) => ({
      ...item,
      point: {...item.point, isDraggable: false, isResizable: false},
    }));
  });


  console.log(pointData)

  const [gf, setGf] = useState(true)

  const [pageData, setPageData] = useState(() => {
    let pageConfigStr = localStorage.getItem('pageConfig');
    let pageConfig;

    try {
      pageConfig = JSON.parse(pageConfigStr!) || {};
    } catch (err) {
      pageConfig = {};
    }
    return pageConfig;
  });

  const vw = window.innerWidth;
  const ref = useRef<HTMLDivElement>(null);
  const refImgDom = useRef<HTMLDivElement>(null);
  const width = useGetScrollBarWidth(ref);

  const sizeMap = useMemo(() => {
    // const size = +(localStorage.getItem('mediaW') || 0);

    /*    console.log(size, isMac, width)
        if (size <= 600) {
          return {
            w: isMac ? 382 : 375 + width + 1,
            iw: 375,
            mt: 55,
            ts: 'scale(0.7) translateY(-80px)',
          };
        } else if (size >= 600 && size <= 1024) {
          return {
            w: isMac ? 780 : 800 + width + 1,
            iw: 768,
            mt: 100,
            ts: 'scale(0.7) translateY(-80px)',
          };
        } else {

        }*/
    return {
      w: 592.28,
      iw: 592.28,
      mt: 0,
      ts: 'none',
    };
  }, []);

  console.log(sizeMap)
  const pcStyle: CSSProperties = useMemo(() => {
    return {
      width: 592.28, //小数会有偏差
      margin: `0px auto`,
      height: '100%',
      overflow: 'auto',
      position: 'relative',
      transform: sizeMap.ts,
      backgroundColor: pageData.bgColor,
    };
  }, [width]);


  const toPreview = async () => {
    // function DPR() { // 获取设备dpi
    //   if (window.devicePixelRatio && window.devicePixelRatio > 1) {
    //     return window.devicePixelRatio;
    //   }
    //   return 1;
    // }
    //
    // let content = document.getElementById("dooring_scroll_box")
    //
    // var contentWidth = parseInt(592.28, 10);
    // var contentHeight = parseInt(content.clientHeight, 10);
    //
    // // 获取像素比
    // const scale = DPR();
    // const canvas = document.createElement('canvas');
    // canvas.width = contentWidth * scale;
    // canvas.height = contentHeight * scale;
    // const pdfCanvas = await html2canvas(refImgDom.current, {
    //   useCORS: true,
    //   canvas,
    //   scale,
    //   contentWidth,
    //   contentHeight,
    //   x: 0,
    //   y: 0,
    // });
    // const imgDataUrl = pdfCanvas.toDataURL();
    // console.log(imgDataUrl)
    //
    // pdfCanvas.toBlob((blob) => {
    //   var url = window.URL.createObjectURL(blob)
    //   // 上面这个是创建一个blob的对象连链接，
    //   var link = document.createElement('a')
    //   // 创建一个链接元素，是属于 a 标签的链接元素，所以括号里才是a，
    //
    //   link.href = url;
    //   // 把上面获得的blob的对象链接赋值给新创建的这个 a 链接
    //   link.setAttribute('download', "results.png")
    //   // 设置下载的属性（所以使用的是download），这个是a 标签的一个属性
    //   // 后面的是文件名字，可以更改
    //   link.click();
    // })

    domtoimage
      .toPng(ref.current, {
        width: 2 * ref.current!.offsetWidth,
        height: 2 * ref.current!.offsetHeight,
        bgcolor: '#fff',
        style: {
          transform: 'scale(2)',
          transformOrigin: 'top left',
          width: ref.current?.offsetWidth + 'px',
          height: ref.current?.offsetHeight + 'px',
        },
        cacheBust: true,
      })
      .then(function (pageData) {
        let contentWidth = ref.current?.clientWidth;
        let contentHeight = ref.current?.offsetHeight;

        //一页pdf显示html页面生成的canvas高度;
        let pageHeight = contentWidth / 592.28 * 841.89;
        //未生成pdf的html页面高度
        let leftHeight = contentHeight;
        //页面偏移
        let position = 0;
        //a4纸的尺寸[595.28,841.89]，html页面生成的canvas在pdf中图片的宽高
        let imgWidth = 595.28;
        let imgHeight = 592.28 / contentWidth * contentHeight;
        let pdf = new jsPDF('', 'pt', 'a4');

        //有两个高度需要区分，一个是html页面的实际高度，和生成pdf的页面高度(841.89)
        //当内容未超过pdf一页显示的范围，无需分页
        if (leftHeight < pageHeight) {
          pdf.addImage(pageData, 'JPEG', 0, 0, imgWidth, imgHeight);
        } else {
          while (leftHeight > 0) {
            pdf.addImage(pageData, 'JPEG', 0, position, imgWidth, imgHeight)
            leftHeight -= pageHeight;
            position -= 841.89;
            //避免添加空白页
            if (leftHeight > 0) {
              pdf.addPage();
            }
          }
        }

        pdf.save('content.pdf');
      });

    // domtoimage
    //   .toBlob(ref.current, {
    //     width: 2 * ref.current!.offsetWidth,
    //     height: 2 * ref.current!.offsetHeight + 400,
    //     bgcolor: '#fff',
    //     style: {
    //       transform: 'scale(2)',
    //       transformOrigin: 'top left',
    //       width: ref.current?.offsetWidth + 'px',
    //       height: ref.current?.offsetHeight + 400 + 'px',
    //     },
    //     cacheBust: true,
    //   })
    //   .then(function(blob: Blob) {
    //     console.log('1-----',blob)
    //     // const formData = new FormData();
    //     // formData.append('file', blob, 'tpl.jpg');
    //
    //     var url = window.URL.createObjectURL(blob)
    //     // 上面这个是创建一个blob的对象连链接，
    //     var link = document.createElement('a')
    //     // 创建一个链接元素，是属于 a 标签的链接元素，所以括号里才是a，
    //
    //     link.href = url;
    //     // 把上面获得的blob的对象链接赋值给新创建的这个 a 链接
    //     link.setAttribute('download', "results.png")
    //     // 设置下载的属性（所以使用的是download），这个是a 标签的一个属性
    //     // 后面的是文件名字，可以更改
    //     link.click();
    //     // 使用js点击这个链接
    //     // uploadFile(formData, cb);
    //
    //     // req.post('/tools/storage/upload', formData).then((res: any) => {
    //     //   cb && cb(res.url);
    //     // });
    //   })
    //   .catch(function(error: any) {
    //     console.log('-----')
    //     console.error('oops, something went wrong!', error);
    //   });

    /*localStorage.setItem('pointData', JSON.stringify(pointData));

    function DPR() { // 获取设备dpi
      if (window.devicePixelRatio && window.devicePixelRatio > 1) {
        return window.devicePixelRatio;
      }
      return 1;
    }

    let content = document.getElementById("dooring_scroll_box")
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
    var contentHeight = parseInt(content.clientHeight, 10);

    console.log(scaleBy)
    console.log(contentWidth)
    console.log(contentHeight,content.clientHeight)
    var canvas = document.createElement("canvas")
    canvas.width = contentWidth / 2 * scaleBy;
    canvas.height = contentHeight * scaleBy;

    // 设定 canvas css宽高为 DOM 节点宽高
    canvas.style.width = `${contentWidth / 2}px`;
    canvas.style.height = `${contentHeight}px`;

    var context = canvas.getContext("2d");
    context.scale(scaleBy, scaleBy);

    // @ts-ignore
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
      // @ts-ignore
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
    })*/

  };

  return (
    <>
      <div
        className="previewContainer"
        id="previewContainer"
        ref={ref}
        style={
          vw > 800
            ? pcStyle
            : {
              position: 'relative',
              height: '100%',
              overflow: 'auto',
              backgroundColor: pageData.bgColor,
            }
        }>
        <div style={{position: 'relative', height: '100%', overflow: 'hidden'}}>
          <div
            ref={refImgDom}
            id="dooring_scroll_box"
            style={{
              height: '100%',
              overflow: gf ? 'hidden' : 'auto',
              WebkitOverflowScrolling: 'touch',
            }}>
            <ViewRender pageData={pageData} pointData={pointData} width={592.28}/>
          </div>
        </div>
      </div>

      <Row>
        <Col>
          <Button
            type="link"
            onClick={toPreview}
            title="预览">
            <EyeOutlined/> 预览
          </Button>
        </Col>
      </Row>
    </>
  );
});

export default PreviewPage;

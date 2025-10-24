import React, { useState, useRef } from 'react';
// import { Document, Page } from 'react-pdf';
import { Document, Page, pdfjs } from 'react-pdf/dist/esm/entry.webpack5';
// import * as pdfworkerjs from 'pdfjs-dist/build/pdf.worker.js';
// pdfjs.GlobalWorkerOptions.workerSrc = pdfworkerjs;
//import * as pdfwork from '@/access/pdf.worker.js';
//pdfjs.GlobalWorkerOptions.workerSrc = require('@/assets/pdf.worker.js');
pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.js', import.meta.url);
import './index.less'

interface PROPS_TYPE{
    file: string|object,  //URL或者base64
    containerHeight?: string|number, //容器高度, 设置后自动变为滚动加载，不设置时一次加载全部页面
    style: object,  //外层样式
}
//@ts-ignore
const PdfDisplay:React.FC<PROPS_TYPE> = (props) => {
    const {file, containerHeight, style} = props;
    const isScrollLoading = containerHeight ? true : false;

    const [numPages, setNumPages] = useState(null); //总页码
    // const [pageNumber, setPageNumber] = useState(16); //当前页码
    const [loadPages, setLoadPage] = useState<any>(null); //每次加载页码

    const pageContainerRef = useRef(null);
    const scollContainerRef = useRef(null);

    //文档事件
    //加载中触发
    const onDocLoadProgress = ({ loaded, total }: any) => {
        // alert('Loading a document: ' + (loaded / total) * 100 + '%');
    };
    //加载成功触发
    const onDocLoadSuccess = ({ numPages }: any) => {
        setNumPages(numPages);
        setLoadPage(isScrollLoading ? 1 : numPages); //加载第一页
    }
    //加载失败触发
    const onDocLoadError = (error: any) => {
        // alert('Error while loading document! ' + error.message)
    }

    //滚动加载监听
    const onScrollListen = (e) => {
        if(!isScrollLoading || !numPages || loadPages === numPages){
            return;
        }

        const boxHeight = e.target.offsetHeight;
        const scrollTop = e.target.scrollTop;
        const contentHeight = scollContainerRef.current.offsetHeight;

        if(contentHeight - scrollTop - 50 <= boxHeight){
            //加载下页
            setLoadPage(page => ++page);
        }
    };

    return (
        <div className="pdf-view-com" style={style}>
            <Document className="documentContainer" 
                file={file}
                error="文件加载失败！"
                loading="努力加载中..."
                noData="暂无电子合同"
                renderMode="canvas"
                onLoadProgress={onDocLoadProgress}
                onLoadSuccess={onDocLoadSuccess}
                onLoadError={onDocLoadError}
            >
                <div className="pageContainer" style={containerHeight ? {height: containerHeight}: {}} ref={pageContainerRef} onScrollCapture={onScrollListen}>
                    <ul className="scollContainer" ref={scollContainerRef}>
                        {loadPages && new Array(loadPages).fill('').map((_, index) => (
                            <li>
                                <Page 
                                    width={800} scale={1} 
                                    pageNumber={index+1} 
                                    renderTextLayer={false} 
                                    renderAnnotationLayer={false}
                                />                                                                
                            </li>
                        ))}
                    </ul>
                </div>                
            </Document>
        </div>
    );
}

export default PdfDisplay;
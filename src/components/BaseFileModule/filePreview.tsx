import React, { forwardRef, useImperativeHandle, useState, useRef } from 'react';
import { Image } from 'antd';
import './filePreview.less';
 
/*
 * @Author: zhouhe
 * @Date: 2023-02-23
 * @Description: 附件预览，配合antd中<Upload>预览使用。目前仅支持图片预览
 * @params: { 
 * 
 *  
 * }
] */

interface PropsTypes {
}

const FilePreview = forwardRef((
    props: PropsTypes,
    ref
) => {
    const [ isOpen, setIsOpen ] = useState<boolean>(false);
    const [ mapList, setMapList ] = useState<any[]>([]); //要展示的文件

    //预览文件属性
    const fileAttr = useRef({
        type: 'img', //默认预览文件类型  img-图片（目前仅支持图片）
        curIndex: 0,  //预览文件的下标
    });  

    //对外暴漏
    useImperativeHandle(ref, ()=>({
        open: onOpen,
    }));

    //打开
    // file：要预览的文件
    // fileList: 可进行预览切换的文件组
    // isPreviewToggle: 是否支持在预览时上一个、下一个的切换
    const onOpen = (file: any, fileList?: any[], isPreviewToggle?:boolean) => {
        if(isPreviewToggle && fileList && fileList.length>0){ //预览一组
            let index:any = 0;
            index = fileList.findIndex((item)=>file.uid === item.uid);
            fileAttr.current.curIndex = index;
            setMapList(fileList);
        } else {  //预览一个
            fileAttr.current.curIndex = 0;
            setMapList([file]);
        }
        fileAttr.current.type = file.type.includes('image') ? 'img' : '';  //目前只支持图片
        if(['img'].includes(fileAttr.current.type)){
            setIsOpen(true);
        }
    };   
    
    //关闭
    const onClose = () => {
        setMapList([]);
        setIsOpen(false);
    };

    return (<>
        {fileAttr.current.type==='img' && <div style={{display: 'none'}}>
            <Image.PreviewGroup preview={{ current: fileAttr.current.curIndex, visible: isOpen, onVisibleChange: onClose }}>
                {mapList.map((item, index) => (
                    <Image 
                        key={`img-${index}`} 
                        src={item.downUrl}
                    />
                ))}
            </Image.PreviewGroup>
        </div>}
        {/* {
            <div className="base-file-preview-component" style={{display: isOpen ? 'block' : 'none'}}>
            </div>
        } */}
    </>);
});

export default FilePreview;

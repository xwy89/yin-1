import { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import { message } from 'antd';
import useUpdate from '@/useHook/useUpdate';
import { uploadFile, getFileDownLoadFlow, deleteFileInfoById } from '@/services/system-common';
// import { downFileBase64, downFileBlob } from '@/utils/utils';
import useFileListById from './useFileListById';

//文件转base64
function getPicBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = function(e) {
      const picBase64Temp = e.target.result;
      resolve(picBase64Temp);
    };
  });
}

interface UPropsCheck {
  accept: string; //接收文件类型
  limit: number; //限制文件大小，单位M。  0时不限制
  multiple: boolean; //是否多文件上传
  previewRef?: any; //预览组件<FilePreview />的ref对象
  isPreviewGroup?: boolean; //是否预览整个附件组（组内必须是同一类型的附件）
  // uploadFile?: ()=>{}
  [props: string]: any;
}

/*
 * @Author: zhouhe
 * @Date: 2022-11-24
 * @Description: 附件上传hook
 *
 * @params: {
 *
 * }
] */

const useFileUpload = (
  uProps: UPropsCheck,
  fileIds?: string[], //要加载文件信息的相应文件id。启用内部加载时，默认仅获取文件信息，不会获取对应的文件base64；要想获取base64时请在外部处理文件信息的获取
  folderName?: string, //文件路径名称
) => {
  const {
    accept,
    limit,
    multiple,
    previewRef,
    isPreviewGroup = false,
    maxCount,
    ...restProps
  } = uProps; //取参数
  const [fileList, setFileList] = useState<any[]>([]); //附件
  const update = useUpdate(); //强制刷新
  // 是否是重新上传
  const [isNewUoload, setIsNewUpload] = useState('0');

  //观察文件id，获取文件信息
  const fileInfoList = fileIds ? useFileListById(fileIds, uProps.listType == 'picture-card') : [];
  useEffect(() => {
    if (fileInfoList && fileInfoList.length > 0) setFileList(fileInfoList);
    else setFileList([]);
  }, [JSON.stringify(fileInfoList)]);

  //上传附件默认固定参数
  const uploadProps = useMemo(
    () => ({
      action: '#',
      multiple: multiple ? multiple : false,
      accept: accept,
      // fileList: fileList,
      // itemRender: (originNode)=>{
      //     return originNode
      // },
      customRequest: (e) => {
        const file = e.file;

        uploadFile({ file: file, folderName: '签约系统' + (folderName ? folderName : '') })
          .then(async (data) => {
            setIsNewUpload('1');
            // message.success('上传成功')
            let baseStr: any = '';
            const isImg = file.type && file.type.includes('image');
            // try {
            //     if(file.type && file.type.includes('image')) baseStr = await getPicBase64(file);
            // } catch {
            // }

            baseStr = await getPicBase64(file);

            setFileList((v) => {
              const index = v.findIndex((item) => item.uid === file.uid);
              file.percent = 100;
              file.status = 'done';
              file.downUrl = baseStr; //用于下载
              file.thumbUrl = isImg ? baseStr : ''; //缩略图
              file.fileId = data.data; //记录返回id用于提交
              v.splice(index, 1, file);
              if (maxCount && maxCount < v.length) {
                v.splice(0, 1);
              }
              return v;
            });
            update();
          })
          .catch((err) => {
            if (err && err.message) {
              message.error(err.message);
            } else {
              message.error('上传失败，请重试');
            }

            setFileList((v) => {
              v.splice(
                v.findIndex((item) => item.uid === file.uid),
                1,
              );
              return v;
            });
            update();
          });
      },
      beforeUpload: (file, fileList) => {
        console.log(113);

        if (file.size === 0) {
          message.error(`文件【${file.name}】为空，请重新上传！`, 5);
          return false;
        }

        // 设置上传文件大小不可超某个范围
        const isLt50M = file.size / 1024 / 1024 < limit;
        if (!isLt50M && limit) {
          message.error(`文件【${file.name}】超过${limit}M限制，不允许上传！`, 5);
          return false;
        }

        //限制上传文件类型
        const fileTypt = accept?.split(',');
        const fileNameType = file?.name.slice(file?.name.lastIndexOf('.') + 1);
        console.log(fileNameType, fileTypt);
        if (accept && !fileTypt?.includes(`.${fileNameType}`)) {
          message.error(`支持上传文件格式：${accept.replaceAll('.', '')}!`);
          // message.error('支持上传jpg/png/doc/xls/ppt/pdf/rar/zip文件');
          // message.error('请上传正确的文件格式！');
          return false;
        }
        // 修改附件上传参数
        file.percent = 0;
        file.status = 'uploading';
        setFileList((v) => v.concat([file]));
      },
      onRemove: (file) => {
        setFileList((v) => {
          v.splice(
            v.findIndex((item) => item.uid === file.uid),
            1,
          );
          return v;
        });
        update();
        // deleteFileInfoById({ fileIds: [file.fileId] })
        //   .then((res) => {
        //     setFileList((v) => {
        //       v.splice(
        //         v.findIndex((item) => item.uid === file.uid),
        //         1,
        //       );
        //       return v;
        //     });
        //     update();
        //   })
        //   .catch((err) => {
        //     // file.status = 'done';  //恢复状态
        //     // message.error('文件删除失败！')
        //     // return false;
        //     setFileList((v) => {
        //       v.splice(
        //         v.findIndex((item) => item.uid === file.uid),
        //         1,
        //       );
        //       return v;
        //     });
        //     update();
        //   });
      },
      onChange: (file, fileList, event) => { },
      onDownload: (file) => {
        //统一使用服务器下载
        getFileDownLoadFlow({ fileId: file.fileId });
        // if(file.downUrl && file.downUrl !== ''){
        //     downFileBase64(file.downUrl, file.name);
        // } else {
        //     //接口获取文件流
        //     getFileDownLoadFlow({fileId: file.fileId});
        // }
      },
      ...restProps,
    }),
    [JSON.stringify(uProps)],
  );

  //上传附件预览相关参数
  const uploadProps2 = useMemo(
    () =>
      previewRef
        ? {
          onPreview: (file: any) => {
            previewRef && previewRef.open(file, fileList, isPreviewGroup);
          },
        }
        : {},
    [JSON.stringify(previewRef), JSON.stringify(fileList), isPreviewGroup],
  );

  //是否都上传完成
  const isUploaded = useCallback(() => {
    return fileList.length === 0 || fileList.every((item) => item.status === 'done');
  }, [JSON.stringify(fileList)]);

  return [
    fileList,
    setFileList,
    { ...uploadProps2, ...uploadProps, fileList },
    isUploaded,
    isNewUoload,
  ];
};

export default useFileUpload;

import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { UploadOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { Button, message, Upload } from 'antd';
import useUpdate from '@/useHook/useUpdate';
import { uploadFile, getFileDownLoadFlow } from '@/services/system-common';
import {
  getFileInfoByIds,
} from '@/services/system-common';
function getPicBase64(file: any) {
  return new Promise((resolve, _reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = function (e) {
      const picBase64Temp = e?.target?.result;
      resolve(picBase64Temp);
    };
  });
}

const newFileUpload: React.FC<{
  maxCount?: any;
  isGetBase64?: any;
  fileIds?: any;
  multiple?: any;
  accept?: any;
  folderName?: any;
  limit?: any;
  ref: any;
  btnName?: any;
}> = forwardRef(
  ({ maxCount, isGetBase64, fileIds, multiple, accept, folderName, limit, btnName }, ref) => {
    const [fileList, setFileList] = useState<any[]>([]);
    const update = useUpdate(); //强制刷新
    const getFile = async () => {
      if (fileIds?.length > 0) {
        try {
          const filePromises = fileIds.map(async (id) => {
            try {
              const res = await getFileInfoByIds({ id });
              return {
                ...res,
                status: 'done',
                uid: res.id,
                name: res.fileName,
                fileId: res.id,
              };
            } catch (err) {
              message.error('获取附件失败！');
              return null; // 可选：过滤掉失败的项
            }
          });

          const results = await Promise.all(filePromises);
          const validResults = results.filter((item) => item !== null); // 过滤失败项

          setFileList(validResults);
          update(); // 确保刷新
        } catch (error) {
          message.error('加载文件列表时发生错误');
        }
      } else {
        setFileList([]); // 没有 fileIds 时清空列表
        update();
      }
    };
    useEffect(() => {
      getFile();
      console.log('111111111111fileIds', fileIds);
    }, [JSON.stringify(fileIds)]);
    useEffect(() => {
      console.log('33333333333333333fileList', fileList);
    }, [fileList]);
    const props: UploadProps = {
      action: '#',
      multiple,
      accept,
      limit,
      fileList,
      showUploadList: { showDownloadIcon: true, showPreviewIcon: true, showRemoveIcon: true },
      beforeUpload: (file) => {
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

        const name = file?.name;
        let flag = false;
        if (fileList.length > 0) {
          fileList.forEach((element) => {
            if (name === element.name) {
              flag = true;
              return message.error(`不允许重复上传！`, 5);
            }
          });
        }
        if (flag) {
          return false;
        }
        //限制上传文件类型
        const fileTypt = accept?.split(',');
        const fileName = file?.name.split('.');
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
        return true;
      },
      customRequest: (e: any) => {
        const file = e.file;

        uploadFile({ file: file, folderName: '签约系统' + (folderName ? folderName : '') })
          .then(async (data) => {
            let baseStr: any = '';
            const isImg = file.type && file.type.includes('image');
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
            e.onSuccess();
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
          });
      },
      onRemove: (file: any) => {
        setFileList((v) => {
          v.splice(
            v.findIndex((item) => item.uid === file.uid),
            1,
          );
          return v;
        });
        update();
        // deleteFileInfoById({ fileIds: [file.fileId] })
        //   .then(() => {
        //     console.log(3333333333333333);
        //     setFileList((v) => {
        //       v.splice(
        //         v.findIndex((item) => item.uid === file.uid),
        //         1,
        //       );
        //       return v;
        //     });
        //     update();
        //   })
        //   .catch(() => {});
      },
      onChange: (_file: any, _fileList: any, _event: any) => {},
      onDownload: (file: any) => {
        //统一使用服务器下载
        getFileDownLoadFlow({ id: file.id });
      },
    };
    const getFileList = () => {
      console.log('fileList', fileList);

      const list: any[] = []; //委托资料上传id集合
      if (fileList.length && fileList.length > 0) {
        fileList.map((item: any) => {
          list.push(item.fileId);
        });
      }
      console.log('getFileList', list);

      return list;
    };
    useImperativeHandle(ref, () => ({
      getFileList,
      setFileList,
    }));
    function init(_tableData: [], _id: string) {}
    return (
      <Upload {...props}>
        <Button icon={<UploadOutlined />}>{btnName ? btnName : '上传'}</Button>
      </Upload>
    );
  },
);

export default newFileUpload;

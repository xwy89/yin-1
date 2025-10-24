import { useState, useRef, useMemo, useEffect } from 'react'
import { message } from 'antd';
import useUpdate from '@/useHook/useUpdate';
import { getFileInfoByIds, getFileDownLoadBase64, batchDownloadBase64 } from '@/services/system-common';

/*
 * @Author: zhouhe
 * @Date: 2022-11-24
 * @Description: 根据附件id获取附件信息
 *
 * @params: {
 *
 * }
] */

const useFileListById = (
  ids: string[],
  isGetBase64?: boolean,  //是否通过接口获取base64，目前默认需要获取的都将是图片类型
) => {
  const [fileInfoList, setFileInfoList] = useState<any[]>([]);

  //附件信息列表
  useEffect(() => {
    if (ids && ids.length > 0) {
      if (isGetBase64) {
        batchDownloadBase64({ ids: ids.toString() }).then((res: any) => {
          let list: any[] = [];
          res.map((item: any) => {
            let downUrl = '';  //下载地址
            let thumbUrl = '';  //缩略图地址
            let type = 'image/' + item.fileName.slice(item.fileName.lastIndexOf('.') + 1)
            downUrl = 'data:' + type + ';base64,' + item.base64;
            thumbUrl = downUrl;
            list.push({
              status: 'done',
              uid: item.fileId,
              fileId: item.fileId,
              name: item.fileName,
              downUrl,  //下载地址
              thumbUrl, //缩略图地址
              type
            })
          })
          setFileInfoList(list);
        }).catch(err => {
          message.error('获取附件失败！')
        })
      } else {
        getFileInfoByIds({ fileIds: ids }).then((res) => {
          let list: any[] = [];
          res.forEach(async (item: any) => {
            let downUrl = '';  //下载地址
            let thumbUrl = '';  //缩略图地址
            let type = (isGetBase64 ? 'image/' : '') + item.fileExtName.replace('.', '');
            try {
              if (isGetBase64) {
                let baseStr = await getFileDownLoadBase64({ fileId: item.fileId });
                downUrl = 'data:' + type + ';base64,' + baseStr;
                thumbUrl = downUrl;
              }
            } catch {
            }

            list.push({
              ...item,
              status: 'done',
              uid: item.fileId,
              name: item.fileName,
              size: item.fileSize,
              type,
              downUrl,  //下载地址
              thumbUrl, //缩略图地址
            })

            //最后更新
            if (list.length === res.length) {
              setFileInfoList(list);
            }
          })
        }).catch(err => {
          message.error('获取附件失败！')
        })
      }
    } else {
      setFileInfoList([]);
    }
  }, [JSON.stringify(ids)]);

  return fileInfoList;
}

export default useFileListById;

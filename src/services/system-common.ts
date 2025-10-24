import {
  getRenewalPath,
  get,
  getHousingPath,
  getSigningPath,
  getRentSigningPath,
  formPost,
  jsonPost,
  getBusinessFilePath,
  responseCommercial,
} from '@/utils/request.js';
import { downloadForexport, downloadForexportPost } from '@/utils/httpDownload';
import { getObjectURL } from '@/utils/utils';
import { message } from 'antd';
import axios from 'axios';
//获取数据字典
export const getDictionary = (params: any) => {
  return responseCommercial(() => get(getSigningPath('bbsiDictEntity/selectByDictCode'), params));
};
// 续租字典
export const getRenewalDictionary = (params: any) => {
  return responseCommercial(() =>
    get(getRenewalPath('v2/atomic/bbsDictEntity/selectByDictCode'), params),
  );
};

//获取租户信息的数据字典
export const getRentInfoDictionary = (params: any) => {
  return responseCommercial(() => get(getRentSigningPath('v2/dict/getDictsByTypeCode'), params));
};

//获取数据字典-合同系统
export const getContractDictionary = (params: any) => {
  return responseCommercial(() => get(getSigningPath('bbsiDictEntity/selectByDictCode'), params));
};

//
export const getSelectOption = (params: any) => {
  return responseCommercial(() => get(getHousingPath('bbhgHouseInfoEntity/dic'), params));
};

export const getDictionaryByDictCode = (params: any) => {
  return responseCommercial(() => get(getSigningPath('bbsiDictEntity/selectByDictCode'), params));
};

export const getPaymenDictionary = (params: any) => {
  return responseCommercial(() =>
    get(getSigningPath('payment/bbpDictEntity/selectByDictCode'), params),
  );
};

//文件系统上传图片
export const uploadImg = (data: any) => {
  return formPost(getFilePath(`upload`), data);
};
// 下载图片
export const downloadFileBase64 = (data: any) => {
  return get(getFilePath(`downloadFileBase64`), data);
};
//文件系统删除图片
export const deleteImg = (data: any) => {
  return jsonPost(getFilePath(`deleteFile?id=${data}`));
};

//文件系统上传文件，data为json格式
export const uploadFile = (data: any) => {
  const formData = new FormData();
  //固定数据
  formData.append('project', 'bzf-system-signing');
  // formData.append('folderName', '签约系统');
  //添加传入数据
  for (let key in data) {
    formData.append(key, data[key]);
  }

  return formPost(getBusinessFilePath(`mcp-file/upload`), formData);
};

//文件系统获取下载地址，需要下载时可配合@/utils/utils中的 downFileUrl 方法
export const getFileDownLoadUrl = (data: any) => {
  return get(getBusinessFilePath(`mcp-file/downloadFile`), data);
};

//文件系统下载文件流，目前看文件系统中文件流除了下载无它用，此处直接调用下载
export const getFileDownLoadFlow = (data: any) => {
  downloadForexport(getBusinessFilePath(`mcp-file/downloadFile`), '下载', data);
};

//文件系统下载文件流
export const getFileFlow = (data: any) => {
  return downloadForexport(
    getBusinessFilePath(`fileManage/downloadFileRecord`),
    '获取',
    data,
    null,
    false,
  );
};

//文件系统下载zip，此处直接调用下载
export const batchDownloadToZip = (data: any) => {
  downloadForexportPost(getBusinessFilePath(`fileManage/batchDownloadToZip`), '下载', data);
};

//文件系统根据id获取文件基本信息
export const getFileInfoById = (params: any) => {
  return responseCommercial(() => get(getBusinessFilePath(`mcp-file/getFileInfo`), params));
};
//文件系统根据ids批量获取文件基本信息
export const getFileInfoByIds = (params: any) => {
  return responseCommercial(() => get(getBusinessFilePath(`mcp-file/getFileInfo`), params));
};

//文件系统删除文件
export const deleteFileInfoById = (params: any) => {
  return responseCommercial(() => jsonPost(getBusinessFilePath(`mcp-file/deleteFile`), params));
};

// 批量下载文件的base64码
export const batchDownloadBase64 = (params: any) => {
  return responseCommercial(() =>
    get(getBusinessFilePath(`mcp-file/downloadFileBase64List`), params),
  );
};
//下载文件的Base64
export const getFileDownLoadBase64 = (params: any) => {
  return responseCommercial(() => get(getBusinessFilePath('mcp-file/downloadFileBase64'), params));
};

export const downloadById = async (params, callBack) => {
  try {
    const response = await axios({
      method: 'get',
      params,
      url: getBusinessFilePath('mcp-file/downloadFile'),
      responseType: 'blob',
    });

    if (response.status === 200) {
      console.log('-----', response);
      let objectURL = getObjectURL(response.data);
      callBack(objectURL);
    } else {
      message.error('下载失败');
    }
  } catch (error) {
    message.error('请求出错');
    console.error(error);
  }
};

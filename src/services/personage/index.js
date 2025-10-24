import {
  get,
  jsonPost,
  getSigningPath,
  responseCommercial,
  getFilePath,
  formPost,
  getBusinessFilePath,
  getHousingPath,
  getCustomerPath,
} from '@/utils/request.js';
import { APP_CONSTANT } from '@/constants.js';
import axios from 'axios';
import { message } from 'antd';
import { errorMessage } from '@/utils/debounce';
// 签约计划 新增
import { downloadForBatchexport } from '@/utils/httpDownload';
const processResult = (result, cbFunc, erFunc) => {
  console.log('processResult', result);
  if (result && result.code === '1') {
    // message.success(result.msg ? result.msg : '请求成功')
    cbFunc && cbFunc(result.data);
  } else {
    message.error(result.msg ? result.msg : '请求失败');
    erFunc && erFunc(result?.code, result?.msg);
  }
};

// 选房列表
export function getOperatorManageList(params) {
  return responseCommercial(() =>
    get(getSigningPath('v2/business/humanRoom/selectByPage'), params),
  );
}

export function getDetailById(params) {
  return responseCommercial(() =>
    get(getSigningPath('v2/business/humanRoom/selectByPage'), params),
  );
}
export const updateProductInfo = (params) => {
  return responseCommercial(() => jsonPost(getSigningPath('v2/sign/updateProductInfo'), params));
};

export const updateById = (params) => {
  return responseCommercial(() => jsonPost(getSigningPath('v2/sign/updateProductInfo'), params));
};

export const insertRecord = (params) => {
  return responseCommercial(() => jsonPost(getSigningPath('v2/sign/updateProductInfo'), params));
};

export const removeById = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('v2/business/bbctContractTemplate/removeById'), params),
  );
};

export const removeByIds = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('v2/business/bbctContractTemplate/removeById'), params),
  );
};

export const exportWhiteList = (params) => {
  return downloadForBatchexport(
    getSigningPath('v2/payment/callNew/exportCollectionWhites'),
    '下载',
    params,
  );
};

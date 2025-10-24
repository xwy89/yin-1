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
// 签约计划 新增
import { downloadForBatchexport } from '@/utils/httpDownload';

// 选房列表
export function getPageInfo(params) {
  return responseCommercial(() => get(getSigningPath('ncyxBanquetApply/getPageInfo'), params));
}

export function getApplyById(params) {
  return responseCommercial(() => get(getSigningPath('ncyxBanquetApply/getApplyById'), params));
}

export function getHistoryLog(params) {
  return responseCommercial(() => get(getSigningPath('ncyxBanquetApply/getHistoryLog'), params));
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

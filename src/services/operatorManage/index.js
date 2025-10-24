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
import { request } from 'umi';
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
  return responseCommercial(() => get(getSigningPath('ncyxShopsEntity/selectByPage'), params));
}
export function getStreetAPI(params) {
  return responseCommercial(() => get(getSigningPath('areaDivision/getStreet'), params));
}

export function getDetailById(params) {
  return responseCommercial(() => get(getSigningPath('ncyxShopsEntity/selectById'), params));
}
export const updateProductInfo = (params) => {
  return responseCommercial(() => jsonPost(getSigningPath('v2/sign/updateProductInfo'), params));
};

export const updateById = (params) => {
  return responseCommercial(() => jsonPost(getSigningPath('ncyxShopsEntity/updateById'), params));
};

export const insertRecord = (params) => {
  return responseCommercial(() => jsonPost(getSigningPath('ncyxShopsEntity/insertRecord'), params));
};

export const removeById = (params) => {
  return responseCommercial(() => jsonPost(getSigningPath('ncyxShopsEntity/removeById'), params));
};

export const removeByIds = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('ncyxShopsEntity/batch/removeById'), params),
  );
};

export const exportWhiteList = (params) => {
  return request(`/api/ncyxaxb-backend/ncyxShopsEntity/exportShops`, {
    method: 'POST',
    data: params,
    getResponse: true, // default
    responseType: 'blob',
  });
};

export function zgselectByPage(params) {
  return responseCommercial(() => get(getSigningPath('ncyxEmployeeEntity/selectByPage'), params));
}

export const zgremoveById = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('v2/business/bbctContractTemplate/removeById'), params),
  );
};

export const zgremoveByIds = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('v2/business/bbctContractTemplate/removeById'), params),
  );
};

export const workerUpdateById = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('ncyxEmployeeEntity/updateById'), params),
  );
};

export const workerInsertRecord = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('ncyxEmployeeEntity/insertRecord'), params),
  );
};

export function workerGetDetailById(params) {
  return responseCommercial(() => get(getSigningPath('ncyxEmployeeEntity/selectById'), params));
}

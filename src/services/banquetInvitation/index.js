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



export function selectByPage(params) {
  return responseCommercial(() =>
    get(getSigningPath('problemGovernEntity/selectByPage'), params),
  );
}

export function getApplyById(params) {
  return responseCommercial(() => get(getSigningPath('problemGovernEntity/selectById'), params));
}

export function getHistoryLog(params) {
  return responseCommercial(() => get(getSigningPath('problemGovernEntity/getHistoryLog'), params));
}

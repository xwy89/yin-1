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

export function selectByPage(params) {
  return responseCommercial(() =>
    get(getSigningPath('ncyxPeopleReportEntity/selectByPage'), params),
  );
}

export function getApplyById(params) {
  return responseCommercial(() => get(getSigningPath('ncyxPeopleReportEntity/selectById'), params));
}

export function getHistoryLog(params) {
  return responseCommercial(() => get(getSigningPath('ncyxPeopleReportEntity/getHistoryLog'), params));
}

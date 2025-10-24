import { get, jsonPost, getSigningPath, getContractPath, getRentSigningPath, responseCommercial, getFilePath, formPost } from '@/utils/request.js';
import {download} from "@/utils/httpDownload";
//下拉接口合集
//签约中计划 小区或楼宇名称
export function selectSignPlanResultOption(params) {
    return responseCommercial(()=>get(getSigningPath('v2/business/humanRoom/selectSignPlanResultOption'), params));
}

// 运营项目
export function selectSignPlanProjectOption(params) {
    return responseCommercial(()=>get(getSigningPath('v2/project/selectProject'), params));
}
// 单位名称
export function selectSignPlanComponentsOption(params) {
    return responseCommercial(()=>get(getSigningPath('v2/business/humanRoom/selectResultCustomerOption'), params));
}

//合同审核 已完成 计划 小区或楼宇名称
export function selectSignPlanResultFinishedOption(params) {
    return responseCommercial(()=>get(getSigningPath('v2/business/humanRoom/selectSignInfoResultOption'), params));
}
//开户行
export function getBankByPorjectOption(params) {
    return responseCommercial(()=>get(getSigningPath('v2/payment/ruleInfo/getBankByPorjectId'), params));
}

// 租户信息国籍
export function getNationality(params) {
    return responseCommercial(()=>get(getRentSigningPath('v2/dict/getNationalitysFormatOneTransform'), params));
}

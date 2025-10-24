import { get, jsonPost, getSigningPath,  getSigningMessagePath,responseCommercial,getBusinessSignaturePath} from '@/utils/request.js';
import { message } from 'antd'
import { download } from '@/utils/httpDownload';


const processResult = (result: any, cbFunc: any, erFunc: any) => {
    if (result && result.code === '1') {
      cbFunc && cbFunc(result.data)
    } else {
      erFunc && erFunc(result?.code, result?.msg)
    }
  }
const processResult1 = (result: any, cbFunc: any, erFunc: any) => {
    if (result && result.code === '1') {
      cbFunc && cbFunc(result)
    } else {
      erFunc && erFunc(result?.code, result?.msg)
    }
  }

  //签约计划签约导人记录
export const getSigningPlanExportNoteData = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/business/humanRoom/selectPreposeImportRecordByPage'), params).then((result: any) => {
      processResult(result, cbFunc, erFunc)
    }).catch((err: any) => {
      err && message.error(err.data.msg)
      erFunc && erFunc("error", err)

    });
  }
  //签约计划 合同导人记录
export const getSigningPlanExportNoteContractData = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/bbsContractImportRecord/selectByPage'), params).then((result: any) => {
      processResult(result, cbFunc, erFunc)
    }).catch((err: any) => {
      err && message.error(err.data.msg)
      erFunc && erFunc("error", err)

    });
  }

  // ---------------------------签约计划代办------------------------------
  // 签约计划列表 卡 签约中 合同审核 计划完成查询列表, 签约计划审核 待办 已办
  export const getSigningPlanList = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/signPlan/selectByPage'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
    // 签约中 合同审核 计划完成列表
  export const getSigningList = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/sign/selectByPage'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }

    // 签约中 终止签约
  export const stopSigning = (params: any, cbFunc: any, erFunc: any = null) => {
    jsonPost(getSigningPath('v2/sign/terminateSign'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }

  //签约计划删除
export const signingPlanRemove = (params: any, cbFunc: any, erFunc: any = null) => {
  jsonPost(getSigningPath('v2/signPlan/removeSignPlan'), params).then((result: any) => {
      processResult(result, cbFunc, erFunc)
    }).catch((err: any) => {
      err && message.error(err.data.msg)
      erFunc && erFunc("error", err)

    });
  }
  //签约计划提交审核
export const signingPlanSubmit = (params: any, cbFunc: any, erFunc: any = null) => {
  jsonPost(getSigningPath('v2/signPlan/submitSignPlan'), params).then((result: any) => {
      processResult(result, cbFunc, erFunc)
    }).catch((err: any) => {
      err && message.error(err.data.msg)
      erFunc && erFunc("error", err)

    });
  }

  // 计划签约详情 统计信息

  export const getPlanDetailStatistic = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/signPlan/selectSignPlanDetail/statistic'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 计划签约详情 人房信息(签约计划)

  export const getPlanDetailRoom = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/business/humanRoom/selectByPageCustomResultSignPlan'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 计划签约详情 人房信息(实时签约)

  export const getRealPlanDetailRoom = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/business/humanRoom/selectByPage'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }

  // 计划签约详情 人房信息-合同预览(包含进行中， 已完成 合同审核的预览)
  export const reviewContract= (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/sign/previewContract'), {...params, previewMode: '1'} ).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 计划签约详情 合同模板详情描述
  export const getContractDetail= (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/business/bbctContractTemplate/selectById'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 根据需要续租的合同编号合同预览
  export const previewContractByContract= (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/sign/previewContractByReletContract'), params).then((result: any) => {
      processResult(result, cbFunc, erFunc)
    }).catch((err: any) => {
      err && message.error(err.data.msg)
      erFunc && erFunc("error", err)

    });
  }
  // 计划签约详情 合同模板预览
  export const signPlanReviewContract= (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/signPlan/previewContract'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 计划签约详情 合同信息

  export const getPlanDetailContract = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/signPlan/selectById'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 计划签约详情 信息模板

  export const getMessageTemplate = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/signPlan/selectMessageTemplateByPlanId'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 计划签约 审批

  export const getPlanDetailAuditList = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/signPlanApprove/selectAuditListByPlanId'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 合同审核 已完成 审批记录

  export const getPlanFinishedAuditList = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/signPlanApprove/selectAuditListBySignId'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
    // 信息发送列表

  export const getMessagetList = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/messageSend/selectByPage'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
    //  信息发送列表的发送按钮
  export const sendMessaget = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/messageSend/sendMessageByPlanId'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
    // 信息发送查看详情
  export const getMessagetDetail = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningMessagePath('messTemplateInfoEntity/selectSendContentByBusinessId'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }

  //  --------------------------------签约计划已办-------------
  //签约计划已办撤回
export const signingPlanCancle = (params: any, cbFunc: any, erFunc: any = null) => {
  jsonPost(getSigningPath('v2/signPlan/cancelSignPlan'), params).then((result: any) => {
      processResult(result, cbFunc, erFunc)
    }).catch((err: any) => {
      err && message.error(err.data.msg)
      erFunc && erFunc("error", err)

    });
  }

  // ---------------------------签约中--------------------------
  // 现场签约 线下签约单条全量查询
  export const getSigningTypeData = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/sign/selectAllById'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
    //  签约计划 详情合同 单条全量查询
  export const getSigningContractDetailData = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/signPlan/selectAllById'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }

  // 更新当前办理人信息
  export const updateApplicanSubmit = (params: any, cbFunc: any, erFunc: any = null) => {
    jsonPost(getSigningPath('v2/sign/updateCurrentTransactorInfo'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }

  // 获取代扣代缴得信息

  export const getAuthenticationData = (params: any, cbFunc: any, erFunc: any = null) => {
    jsonPost(getSigningPath('v2/authentication/queryTransaction'), params).then((result: any) => {
        processResult1(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }

    // 提交短信验证码
  export const submitMessageData = (params: any, cbFunc: any, erFunc: any = null) => {
    jsonPost(getSigningPath('v2/authentication/textMessageAuthentication'), params).then((result: any) => {
        processResult1(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }



    // 手机验证发送短信获取代扣

  export const sendAuthenticationData = (params: any, cbFunc: any, erFunc: any = null) => {
    jsonPost(getSigningPath('v2/authentication/authentication'), params).then((result: any) => {
        processResult1(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 获取开户行信息
  export const getBankByPorjectOption = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/payment/ruleInfo/getBankByPorjectId'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }


      // 更新代缴代扣信息
  export const updateOpenBank = (params: any, cbFunc: any, erFunc: any = null) => {
    jsonPost(getSigningPath('v2/sign/updateBehalfPayServiceInfo'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }

    // 租户信查询
    export const getRentInfo = (params: any, cbFunc: any, erFunc: any = null) => {
      jsonPost(getSigningPath('v2/bbsTenantInfoCollectionEntity/tenantInfoCollectionCheck'), params).then((result: any) => {
          processResult(result, cbFunc, erFunc)
        }).catch((err: any) => {
          err && message.error(err.data.msg)
          erFunc && erFunc("error", err)

        });
      }
    // 保存租户信
    export const saveRentInfo = (params: any, cbFunc: any, erFunc: any = null) => {
      jsonPost(getSigningPath('v2/bbsTenantInfoCollectionEntity/tenantInfoCollectionSave'), params).then((result: any) => {
          processResult(result, cbFunc, erFunc)
        }).catch((err: any) => {
          err && message.error(err.data.msg)
          erFunc && erFunc("error", err)

        });
      }

  // 更新签署合同线下

  export const updateContract = (params: any, cbFunc: any, erFunc: any = null) => {
    jsonPost(getSigningPath('v2/sign/updateSignContractInfo'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }

  // 合同审核提交
  export const contractCheckSubmit = (params: any, cbFunc: any, erFunc: any = null) => {
    jsonPost(getSigningPath('v2/sign/submitSign'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 支付方式表格
  export const paymodeListData = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/business/humanRoom/selectByPageCustomSetRentAndServiceFee'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  // 试算账单表格
  export const getTrialBillData = (params: any, cbFunc: any, erFunc: any = null) => {
    get(getSigningPath('v2/business/humanRoom/selectByPageTrialData'), params).then((result: any) => {
        processResult(result, cbFunc, erFunc)
      }).catch((err: any) => {
        err && message.error(err.data.msg)
        erFunc && erFunc("error", err)

      });
    }
  //签章中心获取电子签章协议文件ID
  export const getAgreementFileIdByCustomerId = (params: any) => {
    return responseCommercial(() => get(getBusinessSignaturePath('signature/v2/agreementFileId'), params));
  }
  //签章中心创建个人用户
  export const createPersonBySignature = (params: any) => {
    return responseCommercial(() => jsonPost(getBusinessSignaturePath('signature/v2/createPerson'), params));
  }

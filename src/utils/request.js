import { request } from 'umi';
import { message } from 'antd';
import { log } from 'console';

//public中文件下载地址（例如：a标签下载href路径）
export const getPublicHref = (fragment) => {
  return `${window.location.origin}${APP_PUBLIC_PREFIX}${fragment}`;
};

//路径定义 所有定义都放到这 房态
export const getHousingPath = (fragment) => {
  return `/api/bzf-business-housing-630/${fragment}`;
};

//路径定义 所有定义都放到这 客户中心
export const getCustomerPath = (fragment) => {
  return `/api/bzf-business-customer-630/${fragment}`;
};
//地理信息接口，查询省市区街道信息
export const getGisPath = (fragment) => {
  return `/api/bzf-business-geographic/${fragment}`;
};
//文件服务器接口
// export const getFilePath = (fragment) => {
//   return `/api/bzf-system-signing-1230/bbfileManagerEntity/${fragment}`;
// };

//新文件服务器接口
export const getBusinessFilePath = (fragment) => {
  return `/api/bzf-business-file/${fragment}`;
};

//路径定义 所有定义都放到这 签约(基础路径前缀)
export const getSigningPath = (fragment) => {
  // return `/api/bzf-system-signing/${fragment}`;
  return `/api/ncyxaxb-backend/${fragment}`;
};
//路径定义 所有定义都放到这 签约(基础路径前缀)
export const getSigning = (fragment) => {
  // return `/api/bzf-system-signing/${fragment}`;
  return `/api/bzf-business-furniture-appliances/${fragment}`;
};
// 续租
export const getRenewalPath = (fragment) => {
  // return `/api/bzf-system-signing/${fragment}`;
  return `/api/bzf-system-renewal/${fragment}`;
};
//租户信息(基础路径前缀)
export const getRentSigningPath = (fragment) => {
  // return `/api/bzf-system-signing/${fragment}`;
  return `/api/bzf-business-tenant-collection/${fragment}`;
};
// 消息发送
export const getSigningMessagePath = (fragment) => {
  // return `/api/bzf-system-signing/${fragment}`;
  return `/api/bzf-business-message/${fragment}`;
};

//路径定义 所有定义都放到这 合同
export const getContractPath = (fragment) => {
  return `/api/bzf-business-contract-630/${fragment}`;
};

//商业项目（商业账单使用）
export const getBusinessSystemPath = (fragment) => {
  return `/api/bzf-system-busisigning-915/${fragment}`;
};

//缩租（缩租）
export const getRentReductionPath = (fragment) => {
  return `/api/bzf-system-withdrawal-915/${fragment}`;
};

//签章中心
export const getBusinessSignaturePath = (fragment) => {
  return `/api/bzf-business-signature-630/${fragment}`;
};

//响应处理 基础系统
export const responseCommercial = (api) => {
  return api()
    .then((res) => {
      console.log('res----', res, res.code);
      if (res && res.code === '1') {
        // Promise.resolve(res.data)
        return res.data;
      } else {
        message.info(res.data.msg ? res.data.msg : '请求失败', 5);
      }
    })
    .catch((err) => {
      console.log('err----', err);

      // const response = err.response && err.response.response ? err.response.response.clone() : null;
      // //过滤文件下载(后端接口不统一，此处并不完全生效。导出之类的请使用 utils/httpDownLoad.js里的方法)
      // if (
      //   response &&
      //   response.headers.get('content-type') === 'application/octet-stream;charset=utf-8'
      // ) {
      //   //debugger;
      //   // resolve(response)
      //   return response;
      // } else {
      //   if (err && err.data && ['2', '3'].includes(err.data.code)) {
      //     message.info(err.data.msg, 5);
      //   } else {
      //     message.info(err.data.msg, 5);
      //   }
      //   // err && message.info(err.message);
      //   return Promise.reject(err);
      // }
      try {
        const response =
          err.response && err.response.response ? err.response.response.clone() : null;

        if (response) {
          const contentType = response.headers.get('content-type') || '';
          // 使用正则表达式进行更灵活的内容类型匹配
          if (/^application\/octet-stream/.test(contentType)) {
            // 如果是文件下载内容类型，则返回响应
            return response;
          }
        }

        // 如果没有响应或响应内容类型不匹配，则处理错误
        if (err && err.data) {
          return handleError(err, err.data.code);
        } else {
          // 处理其他错误情况
          return handleError(err, null);
        }
      } catch (e) {
        // 处理异常情况
        console.error('An error occurred:', e);
        return handleError({ message: e.message }, null);
      }
    });
};
// 错误代码常量定义
const ERROR_CODES_TO_SHOW = ['2', '3'];
const TONG_YI_CHU_LI = '请求异常';
const getSafeErrorMessage = (err) => {
  if (typeof err.data.msg === 'string') {
    return err.data.msg;
  } else {
    return  '';
  }
};
// 错误处理函数
const handleError = (err, code) => {
  try {
    let errorMessage = getSafeErrorMessage(err);
    // if (process.env.NODE_ENV === 'development') {
    if (code && ERROR_CODES_TO_SHOW.includes(code)) {
      message.info(errorMessage, 5);
    } else {
      if (errorMessage) {
        message.info(errorMessage, 5);
      }
    }
    // } else {
    //   message.info(TONG_YI_CHU_LI, 5);
    // }
    return Promise.reject(err);
  } catch (e) {
    // 对于任何在错误处理过程中产生的新错误，我们也进行处理
    console.error('An error occurred in handleError:', e);
    // 可以根据实际情况决定是否要在这里再次抛出错误，或者如何处理这种二次错误
    return Promise.reject(e);
  }
};
export const responseCommercial1 = (api) => {
  return api()
    .then((res) => {
      if (res && res.code === '1') {
        // Promise.resolve(res.data)
        return res;
      } else {
        message.info(res.msg ? res.msg : '请求失败', 5);
      }
    })
    .catch((err) => {
      try {
        const response =
          err.response && err.response.response ? err.response.response.clone() : null;

        if (response) {
          const contentType = response.headers.get('content-type') || '';
          // 使用正则表达式进行更灵活的内容类型匹配
          if (/^application\/octet-stream/.test(contentType)) {
            // 如果是文件下载内容类型，则返回响应
            return response;
          }
        }

        // 如果没有响应或响应内容类型不匹配，则处理错误
        if (err && err.data) {
          return handleError(err, err.data.code);
        } else {
          // 处理其他错误情况
          return handleError(err, null);
        }
      } catch (e) {
        // 处理异常情况
        console.error('An error occurred:', e);
        return handleError({ message: e.message }, null);
      }
    });
};

export const get = (path, params, config) => {
  return request(APP_API_PREFIX + path, { method: 'get', params, ...config });
};

export const jsonPost = (path, data, config) => {
  return request(APP_API_PREFIX + path, { method: 'post', data, ...config });
};

export const formPost = (path, data) => {
  return request(APP_API_PREFIX + path, {
    method: 'post',
    requestType: 'form',
    data,
  });
};
export const deleteWay = (path, params) => {
  return request(APP_API_PREFIX + path, { method: 'delete', params });
};
export const putWay = (path, data) => {
  return request(APP_API_PREFIX + path, { method: 'put', data });
};
export const put = (path, params) => {
  return request(APP_API_PREFIX + path, { method: 'put', params });
};

//目测在这个系统是没用的，但看还有文件调用到，先这么放地下吧，等后期结束了看看是否能都删掉
//路径定义 所有定义都放到这 商业系统
export const getCommercialPath = (fragment) => {
  return `/api/bzf-system-commercial/${fragment}`;
};

export const getSigningPathS = (fragment) => {
  // return `/api/bzf-system-signing/${fragment}`;
  return `/api/bzf-business-file/${fragment}`;
};
//路径定义 所有定义都放到这 签约模板
export const getViewHousePath = (fragment) => {
  return `/api/bzf-business-viewhouse/${fragment}`;
};
//路径定义 所有定义都放到这 签约模板
export const getCheckinPath = (fragment) => {
  return `/api/bzf-system-checkin/${fragment}`;
};
export const getFilePath = (fragment) => {
  return `/api/mcp-file/${fragment}`;
};

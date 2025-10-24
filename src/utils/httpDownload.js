import axios from 'axios';
import { APP_CONSTANT } from '@/constants.js';
import { message } from 'antd';
import { getButton, setButton } from '@/utils/storage';
import { getSigningPath } from '../utils/request';
import { downFileBlob } from './utils';
import qs from 'qs';
import { errorMessage } from './debounce';

const service = axios.create({
  timeout: 120000, // 请求超时时间
});

const getBottonService = axios.create({
  timeout: 500000, // 请求超时时间
});

//文件流下载（非通用下传地址的可以用它，否则请使用 @/services/system-common.ts 下的 getFileDownLoadFlow ）
export const download = (path, mes, fileName) => {
  let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
  return service({
    method: 'get',
    url: APP_API_PREFIX + path,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      tokenId: tokenId,
      clientToken: '8fc6ad1e414549f683ffda7905b5a9fa',
    },
    responseType: 'blob', //设置响应的数据类型为一个包含二进制数据的 Blob 对象，必须设置！！！
  })
    .then((response) => {
      if (response.data.type == 'application/json') {
        const reader = new FileReader();
        reader.readAsText(response.data);
        reader.onload = (e) => {
          let result = JSON.parse(reader.result);
          message.error(result.msg);
        };
      } else {
        // 统一下载方法
        let disposition = decodeURI(response.headers['content-disposition']);
        let fileN = disposition.split('=').pop();
        downFileBlob(response.data, fileName ? fileName : fileN);
        // let objectURL = getObjectURL(response.data);

        // let btn = document.createElement('a');
        // btn.download = decodeURI(response.headers['content-disposition']); //文件类型
        // btn.href = objectURL;
        // btn.click();
        // URL.revokeObjectURL(objectURL);
        // btn = null;
        message.success(mes + '成功');
      }
    })
    .catch(function (error) {
      message.error(mes + '失败');
    });
};

//文件上传 （非通用上传地址的可以用它，否则请使用 @/services/system-common.ts 下的 uploadFile ）
export const uploadFile = (path, data) => {
  //修复漏洞暂时注释掉不用的方法
  let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
  return service({
    method: 'post',
    url: APP_API_PREFIX + path,
    requestType: 'form',
    data,
    headers: {
      'Content-Type': 'multipart/form-data',
      tokenId: tokenId,
    },
  })
    .then((res) => {
      if (res && res.data && res.data.code === '1') {
        return res.data.data;
      } else {
        return Promise.reject({
          msg: res.data.msg,
        });
      }
    })
    .catch((err) => {
      errorMessage(err, err.msg);
    });
};

//get类型下载文件流统一方法
export const downloadForexport = (path, mes, params, fileName) => {
  let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
  return axios({
    method: 'get',
    params: params,
    url: APP_API_PREFIX + path,
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
      tokenId: tokenId,
      clientToken: '8fc6ad1e414549f683ffda7905b5a9fa',
    },
    responseType: 'blob', //设置响应的数据类型为一个包含二进制数据的 Blob 对象，必须设置！！！
  })
    .then((response) => {
      // 统一下载方式
      let disposition = decodeURI(response.headers['content-disposition']);
      let fileN = disposition.split('=').pop();
      downFileBlob(response.data, fileName ? fileName : fileN);
      // let objectURL = getObjectURL(response.data);
      // let btn = document.createElement('a');
      // btn.download = fileName; //文件类型
      // btn.href = objectURL;
      // btn.click();
      // URL.revokeObjectURL(objectURL);
      // btn = null;
      message.success(mes + '成功');
    })
    .catch(function (error) {
      message.error(mes + '失败');
    });
};

//get类型下载文件流统一方法--处理批量导出(参数包含数组)
export const downloadForBatchexportByArray = (path, mes, params, fileName, download = true) => {
  let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
  return axios({
    method: 'get',
    params: params,
    url: APP_API_PREFIX + path,
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
      tokenId: tokenId,
    },
    responseType: 'blob', //设置响应的数据类型为一个包含二进制数据的 Blob 对象，必须设置！！！
    paramsSerializer: function (params) {
      return qs.stringify(params, {
        arrayFormat: 'indices', //  repeat
      });
    },
  })
    .then((response) => {
      if (response.data.type == 'application/json') {
        const reader = new FileReader();
        reader.readAsText(response.data);
        reader.onload = (e) => {
          let result = JSON.parse(reader.result);
          message.error(result.msg);
        };
      } else {
        // 统一下载方法
        let disposition = decodeURI(response.headers['content-disposition']);
        let fileN = disposition.split('=').pop();
        downFileBlob(response.data, fileName ? fileName : fileN);
        message.success(mes + '成功');
      }
      /* if (download) {
        // 统一下载方式
        let disposition = decodeURI(response.headers['content-disposition']);
        let fileN = disposition.split('=').pop();
        downFileBlob(response.data, fileName ? fileName : fileN);
        // let objectURL = getObjectURL(response.data);
        // let btn = document.createElement('a');
        // btn.download = fileName; //文件类型
        // btn.href = objectURL;
        // btn.click();
        // URL.revokeObjectURL(objectURL);
        // btn = null;
        message.success(mes + '成功');

      } else {
        console.log(response.data)
        return response.data;
      } */
    })
    .catch(function (error) {
      message.error(mes + '失败');
    });
};

//get类型下载文件流统一方法--处理批量导出
export const downloadForBatchexport = (path, mes, params, fileName, download = true) => {
  let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
  return axios({
    method: 'get',
    params: params,
    url: APP_API_PREFIX + path,
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
      tokenId: tokenId,
    },
    responseType: 'blob', //设置响应的数据类型为一个包含二进制数据的 Blob 对象，必须设置！！！
  })
    .then((response) => {
      if (response.data.type == 'application/json') {
        const reader = new FileReader();
        reader.readAsText(response.data);
        reader.onload = (e) => {
          let result = JSON.parse(reader.result);
          message.error(result.msg);
        };
      } else {
        // 统一下载方法
        let disposition = decodeURI(response.headers['content-disposition']);
        let fileN = disposition.split('=').pop();
        downFileBlob(response.data, fileName ? fileName : fileN);
        message.success(mes + '成功');
      }
    })
    .catch(function (error) {
      message.error(mes + '失败');
    });
};

export const downloadForexportPost = (path, mes, params, fileName) => {
  let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
  return axios({
    method: 'post',
    data: params,
    url: APP_API_PREFIX + path,
    headers: {
      'Content-Type': 'application/json',
      tokenId: tokenId,
    },
    responseType: 'blob', //设置响应的数据类型为一个包含二进制数据的 Blob 对象，必须设置！！！
  })
    .then((response) => {
      if (response.data.type == 'application/json') {
        const reader = new FileReader();
        reader.readAsText(response.data);
        reader.onload = (e) => {
          let result = JSON.parse(reader.result);
          message.error(result.msg);
        };
      } else {
        // 统一下载方式
        let disposition = decodeURI(response.headers['content-disposition']);
        let fileN = disposition.split('=').pop();
        downFileBlob(response.data, fileName ? fileName : fileN);

        // let objectURL = getObjectURL(response.data);

        // let btn = document.createElement('a');
        // btn.download = fileName+".xlsx"; //文件类型
        // btn.href = objectURL;
        // btn.click();
        // URL.revokeObjectURL(objectURL);
        // btn = null;
        message.success(mes + '成功');
      }
    })
    .catch(function (error) {
      message.error(mes + '失败');
    });
};


export const downloadPostForXz = (path, mes, params, fileName,setLoading) => {
  let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
  return axios({
    method: 'post',
    data: params,
    url: APP_API_PREFIX + path,
    headers: {
      'Content-Type': 'application/json',
      tokenId: tokenId,
    },
    responseType: 'blob', //设置响应的数据类型为一个包含二进制数据的 Blob 对象，必须设置！！！
  })
    .then((response) => {
      if (response.data.type == 'application/json') {
        const reader = new FileReader();
        reader.readAsText(response.data);
        reader.onload = (e) => {
          let result = JSON.parse(reader.result);
          message.error(result.msg);
        };
      } else {
        // 统一下载方式
        let disposition = decodeURI(response.headers['content-disposition']);
        let fileN = disposition.split('=').pop();
        downFileBlob(response.data, fileName ? fileName : fileN);
        if (typeof setLoading === 'function') {
          try {
            // 尝试调用setLoading
            setLoading(false);
          } catch (error) {
            console.error('Error calling the error handler:', error);
          }
        } else {
          console.error('setLoading is not a function');
        }
        message.success(mes + '成功');
      }
    })
    .catch(function (error) {
      message.error(mes + '失败');
    });
};

// export const getCaptcha = (params) => {
//   let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
//   let baseUrl = APP_API_PREFIX;
//   if (process.env.NODE_ENV === 'development') {
//     baseUrl = baseUrl.replace('/dev', '/login-dev');
//   }
//   return service({
//       method: 'get',
//       params,
//       url: baseUrl + '/api/bzf-center-system/getCaptcha',
//       headers: {
//         tokenId
//       },
//       responseType: 'blob', //设置响应的数据类型为一个包含二进制数据的 Blob 对象，必须设置！！！
//     })
//     .then((response) => {
//       return getObjectURL(response.data);
//     })
//     .catch(function(error) {
//       console.log(error);
//     });
// };

// export const getFileUrl = (params) => {
//   let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
//   let baseUrl = APP_API_PREFIX;
//   if (process.env.NODE_ENV === 'development') {
//     baseUrl = baseUrl.replace('/dev', '/login-dev');
//   }
//   return service({
//       method: 'get',
//       url: baseUrl + '/api/mcp-file/getFileInfo?id=' + params,
//       headers: {
//         tokenId
//       },
//     })
//     .then((res) => {
//       return res;
//     })
//     .catch(function(error) {
//       console.log(error);
//     });
// };

function getObjectURL(file) {
  let url = null;
  if (window.createObjectURL != undefined) {
    // basic
    url = window.createObjectURL(file);
  } else if (window.webkitURL != undefined) {
    // webkit or chrome
    try {
      url = window.webkitURL.createObjectURL(file);
    } catch (error) {}
  } else if (window.URL != undefined) {
    // mozilla(firefox)
    try {
      url = window.URL.createObjectURL(file);
    } catch (error) {}
  }
  return url;
}
// export const getPOST = (path, data) => {
//   let tokenId = sessionStorage.getItem('tokenId');
//   service({
//     method: 'post',
//     url: APP_API_PREFIX + path,

//     headers: {
//       'Content-Type': 'application/json',
//       'tokenId': tokenId,
//       'Connection':'keep-alive'
//     },
//     data
//   }).then(response => {
//     return response
//   }).catch(function (error) {
//     return error
//   });
// };

export const getMenuByUserId = () => {
  let tokenId = sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY);
  return getBottonService({
    method: 'get',
    url: APP_API_PREFIX + getSigningPath('bms/menu/getMenuByUserId'),
    params: {},
    headers: {
      'Content-Type': 'application/json',
      tokenId: tokenId,
    },
  })
    .then((res) => {
      let buttonMap = getButton();
      if (res && res.data && res.data.code === '1') {
        if (!buttonMap) {
          if (res.data.data && res.data.data.buttonList) {
            setButton(res.data.data.buttonList);
          }
        }
        return getButton();
      } else {
        return Promise.reject({
          msg: res.data.msg,
        });
      }
    })
    .catch((err) => {
      errorMessage(err, err.msg);
    });
};

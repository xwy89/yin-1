import axios from 'axios';
import { message } from 'antd';
import { getTenantCode, getToken, removeToken } from './auth';
import cfg from '@/config';

let errorCode: any = {
  '401': '认证失败，无法访问系统资源',
  '403': '当前操作没有权限',
  '404': '访问资源不存在',
  default: '系统未知错误，请反馈给管理员',
};

axios.defaults.headers['Content-Type'] = 'application/json;charset=utf-8';
// 创建axios实例
const request = axios.create({
  // axios中请求配置有baseURL选项，表示请求URL公共部分
  baseURL: cfg.API_BASE_URL,
  // 超时
  timeout: 30000,
});

// request拦截器
request.interceptors.request.use(
  config => {
    config.headers['Content-Type'] = 'application/json';
    let token = getToken();
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token; // 让每个请求携带自定义token 请根据实际情况自行修改
    }
    let tenantCode = getTenantCode();
    if (tenantCode) {
      config.headers['tenant_code'] = tenantCode; // 让每个请求携带自定义token 请根据实际情况自行修改
    }

    // get请求映射params参数
    if (config.method === 'get' && config.params) {
      let url = config.url + '?';
      for (const propName of Object.keys(config.params)) {
        const value = config.params[propName];
        var part = encodeURIComponent(propName) + '=';
        if (value !== null && typeof value !== 'undefined') {
          if (typeof value === 'object') {
            for (const key of Object.keys(value)) {
              let params = propName + '[' + key + ']';
              var subPart = encodeURIComponent(params) + '=';
              url += subPart + encodeURIComponent(value[key]) + '&';
            }
          } else {
            url += part + encodeURIComponent(value) + '&';
          }
        }
      }
      url = url.slice(0, -1);
      config.params = {};
      config.url = url;
    }
    return config;
  },
  error => {
    console.log(error);
    Promise.reject(error);
  },
);

function msg2chinese(msg: string) {
  let msgMap: any = {
    'Bad credentials': '密码错误',
  };
  return msgMap[msg] ? msgMap[msg] : msg;
}

// 响应拦截器
request.interceptors.response.use(
  async res => {
    // 未设置状态码则默认成功状态
    const code = res.data.code || 200;
    // 获取错误信息
    const msg = errorCode[code] || res.data.msg || errorCode['default'];
    if (code === 401) {
      message.error('登录状态已过期，您可以继续留在该页面，或者重新登录');
    } else if (code === 500) {
      message.error(msg2chinese(msg));
      return Promise.reject(new Error(msg));
    } else if (code === 416) {
      return Promise.reject('error');
    } else {
      return res.data;
    }
  },
  error => {
    let showmsg = true;
    let errorMessage = error.message;
    if (errorMessage == 'Network Error') {
      errorMessage = '后端接口连接异常';
    } else if (errorMessage.includes('timeout')) {
      errorMessage = '系统接口请求超时';
    } else if (errorMessage.includes('Request failed with status code')) {
      let code = errorMessage.substr(errorMessage.length - 3);
      if (code === '401') {
        showmsg = false;
        removeToken();
        location.href = '/login';
      }
      errorMessage = '系统接口' + code + '异常';
    }
    if (showmsg) {
      message.error(errorMessage);
    }
    return Promise.reject(error);
  },
);

export default request;

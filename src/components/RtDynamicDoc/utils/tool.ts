import {useEffect, useState, useLayoutEffect, RefObject} from 'react';
import {RGBColor} from 'react-color';
import {parse} from 'qs';
import Base64 from './base64';

// 生成uuid
function uuid(len: number, radix: number) {
  let chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split(
    '',
  );
  let uuid = [],
    i;
  radix = radix || chars.length;

  if (len) {
    for (i = 0; i < len; i++) uuid[i] = chars[0 | (Math.random() * radix)];
  } else {
    let r;
    uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-';
    uuid[14] = '4';

    for (i = 0; i < 36; i++) {
      if (!uuid[i]) {
        r = 0 | (Math.random() * 16);
        uuid[i] = chars[i === 19 ? (r & 0x3) | 0x8 : r];
      }
    }
  }

  return uuid.join('');
}

// 将rgba字符串对象转化为rgba对象
function rgba2Obj(rgba = '') {
  let reg = /rgba\((\d+),(\d+),(\d+),(\d+)\)/g;
  let rgbaObj: RGBColor = {r: 0, g: 0, b: 0, a: 0};

  rgba.replace(reg, (_m, r, g, b, a) => {
    rgbaObj = {r, g, b, a};
    return rgba;
  });
  return rgbaObj;
}

export {uuid, rgba2Obj, Base64};

export const isDev = process.env.NODE_ENV === 'development';

export const serverUrl = isDev
  ? 'http://192.168.8.104:3000'
  : window.location.protocol + '//' + window.location.host;

export const protectDomain = isDev
  ? 'http://192.168.8.104:3000'
  : 'https://www.yqage.com';

export function useGetRect() {
  const [rect, setRect] = useState({width: 0, height: 0});
  useEffect(() => {
    setRect({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, []);
  return rect;
}

export function useGetScrollBarWidth(ref: RefObject<HTMLElement>) {
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    if (ref.current) {
      const diff = ref.current.offsetWidth - ref.current.clientWidth;
      setWidth(diff);
    }
  }, [ref]);
  return width;
}

export function useAnimation(state: boolean, delay: number) {
  const [display, setDisplay] = useState(false);
  useEffect(() => {
    let timer: number;
    if (state && display === true) {
      setDisplay(false);
    } else if (!state && display === false) {
      timer = window.setTimeout(() => {
        setDisplay(true);
      }, delay);
    }
    return () => {
      window.clearTimeout(timer);
    };
  }, [delay, display, state]);
  return [display, setDisplay];
}

export function unParams(params = '?a=1&b=2&c=3') {
  if (params.indexOf('?') > -1) {
    params = params.slice(1);
  }
  return parse(params);
}

export function throttle(fn: Function, delay: number) {
  let flag = true;
  return (...args: any) => {
    if (flag) {
      flag = false;
      fn(...args);
      setTimeout(() => {
        flag = true;
      }, delay);
    }
  };
}

export function debounce(func: Function, wait: number) {
  let timeout: any;
  return function () {
    // @ts-ignore
    let context = this;
    let args = arguments;

    if (timeout) clearTimeout(timeout);

    timeout = setTimeout(() => {
      func.apply(context, args);
    }, wait);
  };
}

export function formatTime(fmt: string, dateObj: any) {
  const date = dateObj || new Date();
  const o: any = {
    'M+': date.getMonth() + 1, //月份
    'd+': date.getDate(), //日
    'h+': date.getHours(), //小时
    'm+': date.getMinutes(), //分
    's+': date.getSeconds(), //秒
    'q+': Math.floor((date.getMonth() + 3) / 3), //季度
    S: date.getMilliseconds(), //毫秒
  };
  if (/(y+)/.test(fmt)) {
    fmt = fmt.replace(
      RegExp.$1,
      (date.getFullYear() + '').substr(4 - RegExp.$1.length),
    );
  }
  for (var k in o) {
    if (new RegExp('(' + k + ')').test(fmt)) {
      fmt = fmt.replace(
        RegExp.$1,
        RegExp.$1.length == 1 ? o[k] : ('00' + o[k]).substr(('' + o[k]).length),
      );
    }
  }
  return fmt;
}

/**
 * 对象转url参数
 * @param {*} data
 * @param {*} isPrefix
 */

export const urlencode = (data: any, isPrefix?: boolean) => {
  let prefix = isPrefix ? '?' : '';

  let _result = [];
  for (let key in data) {
    let value = data[key];
    // 去掉为空的参数
    if (['', undefined, null].includes(value)) {
      continue;
    }
    if (value.constructor === Array) {
      value.forEach(_value => {
        _result.push(
          encodeURIComponent(key) + '[]=' + encodeURIComponent(_value),
        );
      });
    } else {
      _result.push(encodeURIComponent(key) + '=' + encodeURIComponent(value));
    }
  }

  return _result.length ? prefix + _result.join('&') : '';
};

export function IsPC() {
  var userAgentInfo = navigator.userAgent;
  var Agents = new Array(
    'Android',
    'iPhone',
    'SymbianOS',
    'Windows Phone',
    'iPad',
    'iPod',
  );
  var flag = true;
  for (var v = 0; v < Agents.length; v++) {
    if (userAgentInfo.indexOf(Agents[v]) > 0) {
      flag = false;
      break;
    }
  }
  return flag;
}

export const _gaw = (w: number) => {
  const vw = IsPC() ? 375 : window.innerWidth;
  return (vw / 375) * w;
};

export const whiteList = [
  {
    n: '徐小夕',
    date: Date.now() + 60 * 60 * 24 * 365,
    page: 100,
  },
  {
    n: '845566211',
    date: Date.now() + 60 * 60 * 24 * 365,
    page: 30,
  },
  {
    n: 'super',
    date: Date.now() + 60 * 60 * 24 * 365,
    page: 5,
  },
  {
    n: 'vip_0601',
    date: Date.now() + 60 * 60 * 24 * 90,
    page: 10,
  },
  // {
  //   n: 'elkefan',
  //   date: Date.now() + 60 * 60 * 24 * 365,
  //   page: 10
  // },
  {
    n: 'sghdcw',
    date: Date.now() + 60 * 60 * 24 * 365,
    page: 50,
  },
  {
    n: 'zlx151545',
    date: Date.now() + 60 * 60 * 24 * 90,
    page: 60,
  },
  {
    n: '光之速文旅推广',
    date: Date.now() + 60 * 60 * 24 * 90,
    page: 50,
  },
];

const name = unParams(window.location.search).n;
export const isDisableAd = name && whiteList.filter(v => v.n === name).length;

export const getCurUSerPageRate = () => {
  const nickname = localStorage.getItem('nickname');
  return whiteList.find(v => v.n === nickname)?.page || 8;
};

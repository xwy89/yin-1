/*
 * @Description: 工具类
 * @Author: ZHe
 * @Date: ~
 */

/************************************************ 数据操作类，判断及其他转换 **************************************************/
import { getDict, setDict } from '@/utils/storage';
import { getDictionary } from '@/services/system-common';
import moment from 'moment';
/* 深克隆 */
export const deepClone = (source) => {
  if (!source && typeof source !== 'object') {
    throw new Error('error arguments', 'shallowClone');
  }
  const targetObj = source.constructor === Array ? [] : {};
  for (const keys in source) {
    if (Object.prototype.hasOwnProperty.call(source, keys)) {
      if (source[keys] && typeof source[keys] === 'object') {
        targetObj[keys] = source[keys].constructor === Array ? [] : {};
        targetObj[keys] = deepClone(source[keys]);
      } else {
        targetObj[keys] = source[keys];
      }
    }
  }
  return targetObj;
};

/* 置空object数据 */
export function clearJson(data) {
  const json = data;
  let key;
  for (key in json) {
    if (json[key] instanceof Array) {
      json[key] = [];
    } else if (
      typeof json[key] === 'object' &&
      Object.prototype.toString.call(json[key]).toLowerCase() === '[object object]' &&
      !json[key].length
    ) {
      json[key] = {};
    } else {
      json[key] = '';
    }
  }
}

/* 判断传入值是否为空 */
export const isEmpty = (input) => {
  return (
    typeof input == 'undefined' ||
    !input ||
    /^\s*(null|0|undefined|false|no)\s*$/i.test(input) ||
    (input instanceof Array && !input.length) ||
    (typeof input == 'object' &&
      (!Object.keys(input).length || ('length' in input && !input.length)))
  );
};

/* 格式化数字-千位分隔符 
    number：要格式化的数字 thousands_sep：千分位符号 */
export const numberThousand = (number, thousands_sep = ',') => {
  let res = number.toString().replace(/\d+/, function (n) {
    // 先提取整数部分
    return n.replace(/(\d)(?=(\d{3})+$)/g, function ($1) {
      return $1 + thousands_sep;
    });
  });
  return res;
};

/* 正则校验表达式
 * type: 【检查类型】
 *     fixedPhone- 座机号: 区号-号码，例如：0757-88738692
 *     phone- 11位手机号
 *
 */
//
export const comRegular = (type) => {
  switch (type) {
    case 'fixedPhone':
      return /^((0\d{2,3})-)(\d{7,8})(-(\d{3,}))?$/;
    case 'phone':
      // return /^(1(?:3\d|4[4-9]|5[0-35-9]|6[67]|7[013-8]|8\d|9\d)\d{8})?$/;
      return /^(?:(?:\+|00)86)?1[3-9]\d{9}$/;
    default:
      throw new Error('获取的正则不存在');
  }
};

/* 正则校验表达式
 * type: 【检查类型】
 * 邮箱验证
 *
 */
//
export const emailRegular = () => {
  return /^[A-Za-z0-9-._]+@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,8})$/;
};
// 6位的验证码
export const verificationCode = () => {
  return /^[0-9]{6}$/;
};

// 姓名的校验（不能数字和字符）
export const nameRegular = () => {
  return /^[\u4e00-\u9fa5\a-zA-Z]+$/;
};

// 身份证的校验
export const idCardRegular = () => {
  return /^(\d{6})(18|19|20)?(\d{2})([01]\d)([0123]\d)(\d{3})(\d|X)?/;
};
// 证件号码的校验
export const certificateRegular = (type) => {
  switch (type) {
    case 'idCard':
      return /^(\d{6})(18|19|20)?(\d{2})([01]\d)([0123]\d)(\d{3})(\d|X)?/;
    case 'passport':
      return /^(E|G|P|S|D)\d{8}$|^([GS]\d{8,10}|E\d{7})$/;
    case 'otherCerificate':
      return /^[^\u4e00-\u9fa5]+$/;
    default:
      throw new Error('获取的正则不存在');
  }
};

// 银行卡号

export const bankRegular = () => {
  return /^[1-9]\d{9,29}$/;
};

// 不含中文校验
export const noChineseRegular = () => {
  return /^[^\u4e00-\u9fa5]+$/;
};

// 根据身份证计算出出生日期
export const conmputedBirth = (val) => {
  const year = val.substring(6, 10); //截取身份证上的年
  const month = val.substring(10, 12); //截取身份证上的月
  const day = val.substring(12, 14); //截取身份证上的日
  return year + '-' + month + '-' + day;
};

// 根据身份证计算年龄
export const conmputedAge = (val) => {
  const year = val.substring(6, 10);
  const months = val.substring(10, 12); //截取身份证上的月
  const days = val.substring(12, 14); //截取身份证上的日
  const myDate = new Date();
  const month = myDate.getMonth() + 1;
  const day = myDate.getDate();
  let age = myDate.getFullYear() - year - 1;
  if (months < month || (months == month && days <= day)) {
    age++;
  }
  return age;
};

/************************************************ 运算函数类，用来得到精确的结果 **************************************************/

/* 加法函数 */
export const accAdd = (arg1, arg2) => {
  let r1, r2, m;
  try {
    r1 = arg1.toString().split('.')[1].length;
  } catch (e) {
    r1 = 0;
  }
  try {
    r2 = arg2.toString().split('.')[1].length;
  } catch (e) {
    r2 = 0;
  }
  m = Math.pow(10, Math.max(r1, r2));
  return (arg1 * m + arg2 * m) / m;
};

/* 减法函数 */
export const accSubtr = (arg1, arg2) => {
  let r1, r2, m, n;
  try {
    r1 = arg1.toString().split('.')[1].length;
  } catch (e) {
    r1 = 0;
  }
  try {
    r2 = arg2.toString().split('.')[1].length;
  } catch (e) {
    r2 = 0;
  }
  m = Math.pow(10, Math.max(r1, r2));
  // 动态控制精度长度
  n = r1 >= r2 ? r1 : r2;
  return ((arg1 * m - arg2 * m) / m).toFixed(n);
};

/* 乘法运算 */
export const accMul = (arg1, arg2) => {
  let m = 0;
  let s1 = arg1.toString();
  let s2 = arg2.toString();
  try {
    m += s1.split('.')[1].length;
  } catch (e) {
    m += 0;
  }
  try {
    m += s2.split('.')[1].length;
  } catch (e) {
    m += 0;
  }

  return (Number(s1.replace('.', '')) * Number(s2.replace('.', ''))) / Math.pow(10, m);
};

/* 除法运算 */
export const accDiv = (arg1, arg2) => {
  let t1 = 0;
  let t2 = 0;
  try {
    t1 = arg1.toString().split('.')[1].length;
  } catch (e) {
    t1 = 0;
  }
  try {
    t2 = arg2.toString().split('.')[1].length;
  } catch (e) {
    t2 = 0;
  }

  let r1 = Number(arg1.toString().replace('.', ''));
  let r2 = Number(arg2.toString().replace('.', ''));
  return (r1 / r2) * Math.pow(10, t2 - t1);
};

/************************************************ Date日期操作类 **************************************************/

/* 日期转字符串 */
export function parseDate2Str(time = new Date(), format = '{y}-{M}-{d} {h}:{m}:{s}') {
  let result = '';
  let date = new Date();
  const type = typeof time;
  if (type === 'object') {
    date = time;
  } else if (type === 'number') {
    date = new Date(time);
  }
  const formatObj = {
    y: date.getFullYear(),
    M: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    m: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay(),
  };
  result = format.replace(/\{[yMdhmsa]+\}/g, (val) => {
    const key = val.replace(/\{|\}/g, '');
    const value = formatObj[key];
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value];
    }
    return value.toString().padStart(2, '0');
  });
  return result;
}

/* 字符串转日期 */
export function parseStr2Date(time = '', separator = ['-', ' ', ':']) {
  let result = new Date();
  const regexp = `/[${separator.join('')}]/g`;
  const data = time.split(eval(regexp));
  switch (data.length) {
    case 3:
      result = new Date(+data[0], +data[1] - 1, +data[2]);
      break;
    case 6:
      result = new Date(+data[0], +data[1] - 1, +data[2], +data[3], +data[4], +data[5]);
      break;
  }
  return result;
}

export const getYear = () => {
  let date = new Date();
  return date.getFullYear();
};

/* 时间格式化-数字补0操作(时间格式化的前置加0) */
export const addZero = (num, len = 2) => {
  // padStart为ES6的字符串拼接方法
  return `${num}`.padStart(len, '0');
};

//计算前n天时间
export const getBeforeDate = (now, n) => {
  let date = now ? new Date(now) : new Date();
  let oneDay = 1000 * 60 * 60 * 24; //一天的毫秒数
  date.setTime(date.getTime() - oneDay * n);

  let y = date.getFullYear();
  let m = date.getMonth() + 1;
  let d = date.getDate();
  return `${y}-${m < 10 ? '0' + m : m}-${d < 10 ? '0' + d : d}`;
};

/************************************************ 颜色rgb类，生成及转换 **************************************************/

/* 颜色RGB转十六进制 */
export const rgbToHex = (r, g, b) => {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

/* 生成随机十六进制颜色
    可以使用 Math.random 和 padEnd 属性生成随机的十六进制颜色 */
export const randomHex = () => {
  // 例Result: #92b008
  return `#${Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padEnd(6, '0')}`;
};

/************************************************ 系统其他操作类 **************************************************/

/* 返回计算后的字号或宽度 px=>vm */
export const setVM = (px) => {
  //px与vw换算函数
  //1vw = 1/100视口宽度
  const viewportWidth = process.env.VUE_APP_VIEWPORT_WIDTH;
  return (px / ((1 / 100) * viewportWidth)).toFixed(2);
};

/* 获取网址的url参数并返回值 【goole.com?search=easy&page=3】 */
export const getParameters = (URL) => {
  URL = JSON.parse(
    '{"' +
      decodeURI(URL.split('?')[1]).replace(/"/g, '\\"').replace(/&/g, '","').replace(/=/g, '":"') +
      '"}',
  );
  return JSON.stringify(URL);
};

/* 下载二进制文件流 */
export const downFileBlob = (content, fileName) => {
  const blob = content; //content就是blob形式,否则要像上面创建
  if ('download' in document.createElement('a')) {
    // 非IE下载
    const elink = document.createElement('a'); //创建一个a标签通过a标签的点击事件区下载文件
    elink.download = fileName;
    elink.style.display = 'none';
    elink.href = URL.createObjectURL(blob); //使用blob创建一个指向类型数组的URL
    document.body.appendChild(elink);
    elink.click();
    // 每次调用URL.createObjectURL,都会创建一个新的URL对象，浏览器内存中会保持对该对象的引用
    // 只有在document销毁时，才会释放此部分内存
    // 在考虑性能的情况下，在url使用结束后，最好释放此部分内存
    URL.revokeObjectURL(elink.href); // 释放URL 对象
    document.body.removeChild(elink);
  } else {
    // IE10+下载
    navigator.msSaveBlob(blob, fileName);
  }
};

/* 下载文件url */
export const downFileUrl = (url, fileName) => {
  const elink = document.createElement('a'); //创建一个a标签通过a标签的点击事件区下载文件
  elink.download = fileName;
  elink.style.display = 'none';
  elink.href = URL.createObjectURL(blob); //使用blob创建一个指向类型数组的URL
  document.body.appendChild(elink);
  elink.click();
  // 每次调用URL.createObjectURL,都会创建一个新的URL对象，浏览器内存中会保持对该对象的引用
  // 只有在document销毁时，才会释放此部分内存
  // 在考虑性能的情况下，在url使用结束后，最好释放此部分内存
  URL.revokeObjectURL(elink.href); // 释放URL 对象
  document.body.removeChild(elink);
};

/* 下载base64 */
export const downFileBase64 = (code, fileName) => {
  let parts = code.split(';base64,');
  let contentType = parts[0].split(':')[1];
  let raw = window.atob(parts[1]);
  let rawLength = raw.length;

  let uInt8Array = new Uint8Array(rawLength);

  for (let i = 0; i < rawLength; ++i) {
    uInt8Array[i] = raw.charCodeAt(i);
  }

  let blob = new Blob([uInt8Array], {
    type: contentType,
  });
  downFileBlob(blob, fileName);
};

/* 转换文件流为url */
export const getObjectURL = (file) => {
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
};

/* 下拉框根据key返回name */
export const getNameBySelectKey = (value, key, name, dataSource) => {
  if (dataSource && dataSource.length > 0) {
    let str = '';
    dataSource.map((item) => {
      if (item[key] === value) {
        str = item[name];
      } else {
        return value;
      }
    });
    return str;
  } else {
    return value;
  }
};

/* 字典根据key返回name */
export const getDicBySelectKey = (value, type) => {
  const dataSource = getDictData(type);
  if (dataSource && dataSource.length > 0) {
    let str = '';
    dataSource.map((item) => {
      if (item.code === value) {
        str = item.meaning;
      }
    });
    return str;
  } else {
    return '';
  }
};

export const getDictData = (dictType) => {
  let dict = getDict();
  if (dict && dict[dictType]) {
    return dict[dictType];
  } else {
    getDictionary({
      dictCode: dictType,
    }).then((data) => {
      //存储
      if (!dict) dict = {};
      dict[dictType] = data;
      setDict(dict);
      return data;
    });
  }
};

export const hiddenCardId = (str, frontLen, endLen, cha) => {
  var len = str.length - frontLen - endLen;
  var xing = '';
  for (var i = 0; i < len; i++) {
    xing += cha;
  }
  return str.substring(0, frontLen) + xing + str.substring(str.length - endLen);
};

/**
 * 向指定日期添加几个月，并减去一天。
 * 该函数考虑了不同月份天数的差异，以及闰年二月的情况。
 *
 * @param {String|Date} start - 开始日期，可以是日期字符串或Date对象。
 * @param {Number} monthsToAdd - 要添加的月份数。
 * @returns {Object} 返回一个moment对象，代表经过添加月份和减去天数后的日期。
 */
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
export const addMonthsAndSubtractDay = (start, monthsToAdd) => {
  const startDate = new Date(start); // 将start转换为Date对象
  const startDay = startDate.getDate(); // 获取开始日期的日份
  const endMonth = moment(startDate).add(monthsToAdd, 'months'); // 计算结束月份

  // 如果开始日期是当月的第一天
  if (startDay === 1) {
    // 返回结束月份的最后一天
    return moment(startDate)
      .add(monthsToAdd - 1, 'months')
      .endOf('month');
  } else if ((startDay === 30 || startDay === 31) && endMonth.month() === 1) {
    // 如果开始日期是30或31日，且结束月份为二月，则返回二月的最后一天
    return endMonth.endOf('month');
  } else if (startDay === 29 && endMonth.month() === 1) {
    const yearToCheck = moment(endMonth).year();
    if (isLeapYear(yearToCheck)) {
      console.log(`${yearToCheck}年是闰年`);
      return endMonth.subtract(1, 'days');
    } else {
      console.log(`${yearToCheck}年是平年`);
      return endMonth.endOf('month');
    }
  } else if (
    startDay === 31 &&
    (endMonth.month() + 1 === 4 ||
      endMonth.month() + 1 === 6 ||
      endMonth.month() + 1 === 9 ||
      endMonth.month() + 1 === 11)
  ) {
    // 如果开始日期是31日，且结束月份为4、6、9、11月之一，则直接返回该月的最后一天
    return endMonth;
  } else {
    // 否则，返回计算得到的结束日期的前一天
    return endMonth.subtract(1, 'days');
  }
};

export const NumberProps = {
  min: '0', //最小值
  max: '999999999999999.99', //最大值
  stringMode: true, //字符值模式，开启后支持高精度小数
  step: '0.01', //小数位数
  formatter: (value) => {
    //指定输入框展示值的格式
    const reg1 = `${value}`.replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');
    return reg1.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    //如果不需要添加千位分隔符可以直接返回return reg1
  },
};

// 生成唯一 id
export const algorithm = () => {
  let abc = [
    'a',
    'b',
    'c',
    'd',
    'e',
    'f',
    'g',
    'h',
    'i',
    'g',
    'k',
    'l',
    'm',
    'n',
    'o',
    'p',
    'q',
    'r',
    's',
    't',
    'u',
    'v',
    'w',
    'x',
    'y',
    'z',
  ];
  let [max, min] = [
    Math.floor(Math.random() * (10 - 7 + 1) + 1),
    Math.floor(Math.random() * (17 - 10 + 1) + 17),
  ];
  abc = abc
    .sort(() => 0.4 - Math.random())
    .slice(max, min)
    .slice(0, 8)
    .join('');
  var a = new Date().getTime() + abc;
  return a;
};

export const APP_PUBLIC_PREFIX = () => {
  return APP_PUBLIC_PREFIX === '/business-manage-web/';
};

/**
 *
 * @param {Date or String} date1 日期1
 * @param {Date or String} date2 日期2
 * @returns 两个日期相差的月份数
 */
export const monthNumber = (date1, date2) => {
  const dateOne = new Date(date1);
  const dateTwo = new Date(date2);
  // 第一个日期的年和月
  const yearOne = dateOne.getFullYear();
  const monthOne = dateOne.getMonth() + 1;
  // 第二个日期的年和月
  const yearTwo = dateTwo.getFullYear();
  const monthTwo = dateTwo.getMonth() + 1;
  // 两个日期的月份数
  const oneMonthNum = yearOne * 12 + monthOne;
  const twoMonthNum = yearTwo * 12 + monthTwo;
  return Math.abs(oneMonthNum - twoMonthNum);
};

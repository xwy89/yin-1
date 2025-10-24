/*
 * @Description: 信息存取
 * @Author: ZHe
 * @Date: ~
 */

/**
 * @description: 数据字典-存储、获取、清除
 * @param {*}
 * @return {*}
 */
const DICT_STORAGE = 'localStorage';
const DICT_KEY = 'dictionary';
const BUTTON_KEY = 'buttonStorage';
export function getDict() {
  let dict;
  switch (DICT_STORAGE) {
    case 'sessionStorage':
      dict = sessionStorage.getItem(DICT_KEY)
      break
    case 'localStorage':
      dict = localStorage.getItem(DICT_KEY)
      break
    default:
      break
  }
  const dataobj = JSON.parse(dict);//解析出json对象
  //如果跨天则过期重新获取
  if(dataobj && dataobj.time && new Date().getDate() !== new Date(dataobj.time).getDate()) {
    clearDict(); //清除
    return false;//提示过期
  } else {
    return dataobj ? dataobj.value : null;
  }
}
export function setDict(value) {
  const curtime = new Date().getTime();//获取当前时间
  let save = JSON.stringify({value, time:curtime})
  switch (DICT_STORAGE) {
    case 'sessionStorage':
      sessionStorage.setItem(DICT_KEY, save)
      break
    case 'localStorage':
      localStorage.setItem(DICT_KEY, save)
      break
    default:
      break
  }
}
export function clearDict() {
  switch (DICT_STORAGE) {
    case 'sessionStorage':
      sessionStorage.removeItem(DICT_KEY)
      break
    case 'localStorage':
      localStorage.removeItem(DICT_KEY)
      break
    default:
      break
  }
}

export function getButton() {
  let buttonMap;
  switch (DICT_STORAGE) {
    case 'sessionStorage':
      buttonMap = sessionStorage.getItem(BUTTON_KEY)
      break
    case 'localStorage':
      buttonMap = localStorage.getItem(BUTTON_KEY)
      break
    default:
      break
  }
  const dataobj = JSON.parse(buttonMap);//解析出json对象
  return dataobj
}
export function setButton(list) {
  var map = {};
  for(var index in list){
    if(list[index].funcCode && list[index].funcCode !== ""){
      map[list[index].funcCode] = list[index].funcCode;
    }
  }
  let save = JSON.stringify(map)
  switch (DICT_STORAGE) {
    case 'sessionStorage':
      sessionStorage.setItem(BUTTON_KEY, save)
      break
    case 'localStorage':
      localStorage.setItem(BUTTON_KEY, save)
      break
    default:
      break
  }
}

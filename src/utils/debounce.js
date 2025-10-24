import { message } from 'antd';
import { escape } from 'lodash';
export function debounce(fn, delay) {
  let timer = null;

  return function () {
    if (timer) {
      clearTimeout(timer); //如果方法多次触发，则把上次记录的延迟执行代码清掉，重新开始
    }
    timer = setTimeout(() => {
      fn.apply(this, arguments);
      timer = null;
    }, delay);
  };
}

export function errFun(erFunc, err) {
  // 在尝试调用erFunc之前进行显式的类型检查，确保它是一个函数
  if (typeof erFunc === 'function') {
    try {
      // 尝试调用erFunc，并传入错误信息
      erFunc('error', err);
    } catch (error) {
      // 在这里处理或记录错误，下面是一个简单的示例，实际应用中可能需要更复杂的逻辑
      console.error('Error calling the error handler:', error);

      // 根据需要，可以选择是否将错误向上抛出，或者执行其他错误恢复逻辑
      // throw error;
    }
  } else {
    // 如果erFunc不是一个函数，这里的逻辑可以根据需要进行调整
    // 例如，可以记录一条错误日志，或者执行其他的错误处理流程
    console.error('erFunc is not a function');
  }
}

// 定义错误消息常量，便于维护和国际化
const UNKNOWN_ERROR = '未知错误';
const REQUEST_FAILED = '请求失败';

export const errorMessage = (error, mes) => {
  // 验证error对象有效性
  if (!error || typeof error !== 'object') {
    return UNKNOWN_ERROR;
  }
  if (mes) {
    return message.error(mes);
  }
};

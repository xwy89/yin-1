export const APP_CONSTANT = {
  USER_INFO_KEY: 'userInfo',
  TOKEN_KEY: 'tokenId',
  TOP_TABS: 'topTabs',
  PAGE_SIZE: 10,
};

export const DATETIME_FORMAT = {
  FULL_DATETIME: 'YYYY-MM-DD HH:mm:ss',
  DATE: 'YYYY-MM-DD',
  START_TEMP: 'YYYY-MM-DD 00:00:00',
  END_TEMP: 'YYYY-MM-DD 23:59:59',
};

// 短信发送状态
export const SMS_SENDING_STATUS = { 0: '未发送', 1: '成功', 2: '失败' };

// 看房状态
export const LOOK_ROOM_STATUS = {
  '01': '待配置看房规则',
  '02': '待发送预约通知',
  '03': '待预约',
  '04': '未预约',
  '05': '待看房',
  '06': '已看房',
  '07': '未看房',
};

// 选房状态
export const PICK_ROOM_STATUS = {
  '01': '选房规则待配置',
  '02': '选房通知待发送',
  '03': '待选房',
  '04': '签约规则待配置',
  '05': '已选房',
  '06': '未选房',
};

// 项目状态
export const PROJECT_STATUS = {
  10: { code: 'viewhouse-waiting', desc: '待看房' },
  15: { code: 'viewhouse-ongoing', desc: '看房中' },
  20: { code: 'viewhouse-finish', desc: '看房完成' },
  25: { code: 'selecthouse-waiting', desc: '待选房' },
  30: { code: 'selecthouse-ongoing', desc: '选房中' },
  35: { code: 'signing-waiting', desc: '待签约' },
  40: { code: 'signing-ongoing', desc: '签约中' },
  45: { code: 'checkin-waiting', desc: '待入住' },
  50: { code: 'checkin-ongoing', desc: '入住中' },
  55: { code: 'checkin-finish', desc: '入住完成' },
};

// 性别
export const GENDER_MAP = { MAN: '男', FEMALE: '女' };

const rtRulePhone = {pattern: /^1[3|4|5|7|8][0-9]\d{8}$/, message: '请输入正确的手机号'}
const rtRuleCommonString = {pattern: new RegExp(/^[0-9a-zA-Z_]{1,}$/, "g"), message: '名称只允许包含数字、字母和下划线'}

export {rtRulePhone, rtRuleCommonString}

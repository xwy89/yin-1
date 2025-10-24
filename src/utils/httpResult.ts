export class HttpResult {
    isSuccess: boolean;
    data: any;
    msg: string;

    constructor(isSuccess = true, msg: '', data: any, typeArr: [] | null) {
        this.isSuccess = isSuccess
        this.msg = msg
        if (typeArr) {
            this.data = this.copyTransFunc(data, typeArr)
        } else {
            this.data = data
        }
    }

    // @ts-ignore
    copyTransFunc(obj: any, typeArr: []) {
        let result;
        let toString = Object.prototype.toString;
        if (toString.call(obj) === '[object Array]') {
            result = [];
            for (let i = 0; i < obj.length; i++) {
                result[i] = this.copyTransFunc(obj[i], arguments[1])
            }
        } else if (toString.call(obj) === '[object Object]') {
            result = {};
            for (let _key in obj) {
                if (obj.hasOwnProperty(_key)) {
                    let flag = 0, _value = null;
                    for (let j = 0; j < arguments[1].length; j++) {
                        if (arguments[1][j].key === _key) {
                            flag = 1;
                            _value = arguments[1][j].value
                        }
                    }
                    if (flag) {
                        // @ts-ignore
                        result[_value] = this.copyTransFunc(obj[_key], arguments[1]);
                    } else {
                        // @ts-ignore
                        result[_key] = this.copyTransFunc(obj[_key], arguments[1])
                    }
                }
            }
        } else {
            return obj
        }
        return result
    }
}

export class HttpResultByData extends HttpResult {
    constructor(data: any, typeArr: [] | null) {
        super(data.isSuccess, data.msg, data.data, typeArr);
    }
}

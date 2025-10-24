import axios from "axios";

const request = axios.create({
  // axios中请求配置有baseURL选项，表示请求URL公共部分
  // 超时
  timeout: 30000,
});

const dragPlus = '/dragPlus';

//获得图片库
export function getFileBoxList() {
  return request({
    url: dragPlus + '/drag/fileBox/list',
    method: 'get',
  });
}

//添加到图片库
export function addFileBoxList(data: any) {
  return request({
    url: dragPlus + '/drag/fileBox',
    data: data,
    method: 'post',
  });
}

export function delFileBoxList(url: string) {
  return request({
    url: dragPlus + '/drag/fileBox/del?url=' + url,
    method: 'get',
  });
}

//文件上传
export function uploadFile(formData: any, cb: any) {
  request.post('/tools/storage/upload', formData).then((res: any) => {
    cb && cb(res.data);
  });
}

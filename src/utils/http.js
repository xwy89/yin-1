import { request } from 'umi';
// fjj
export const get = (path, params) => {
  return request(APP_API_PREFIX + path, { method: 'get', params });
};

export const jsonPost = (path, data) => {
  return request(APP_API_PREFIX + path, { method: 'post', data });
};

export const formPost = (path, data) => {
  return request(APP_API_PREFIX + path, {
    method: 'post',
    requestType: 'form',
    data,
  });
};
export const deleteWay = (path, params) => {
  return request(APP_API_PREFIX + path, { method: 'delete', params });
};
export const putWay = (path, data) => {
  return request(APP_API_PREFIX + path, { method: 'put', data });
};
export const put = (path, params) => {
  return request(APP_API_PREFIX + path, { method: 'put', params });
};
//房间管理编辑物品信息
export const putEditRoomGoodsInfo = (path, params) => {
  return request(APP_API_PREFIX + path, {
    method: 'put',
    params: { roomId: params.roomId, houseInfoId: params.houseInfoId },
    data: params.voList,
  });
};

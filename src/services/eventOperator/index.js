import { get, jsonPost, getSigningPath, responseCommercial } from '@/utils/request.js';
export function getDetailById(params) {
  return responseCommercial(() =>
    get(getSigningPath('ncyxEventOperatorEntity/selectById'), params),
  );
}
export const updateById = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('ncyxEventOperatorEntity/saveById'), params),
  );
};

export const insertRecord = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('ncyxEventOperatorEntity/insertRecord'), params),
  );
};
export function selectByPage(params) {
  return responseCommercial(() =>
    get(getSigningPath('ncyxEventOperatorEntity/selectByPage'), params),
  );
}

export function selectById(params) {
  return responseCommercial(() =>
    get(getSigningPath('ncyxEventOperatorEntity/selectById'), params),
  );
}

export const removeById = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('ncyxEventOperatorEntity/removeById'), params),
  );
};
export const removeByIds = (params) => {
  return responseCommercial(() =>
    jsonPost(getSigningPath('ncyxEventOperatorEntity/batch/removeById'), params),
  );
};

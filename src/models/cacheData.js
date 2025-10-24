/*
 * @Author: 王杰
 * @Date: 2022-09-27 10:56:43
 * @LastEditors: 王杰
 * @LastEditTime: 2022-09-27 10:58:35
 * @Description: 缓存数据存储区
 */
export default {
  namespace: 'cacheData',

  state: {
    houseMangeCache: null,
    bedMangeCache: null,
    areaData: '',
  },

  effects: {},
  reducers: {
    // 房源管理缓存信息
    fetchHouseMangeCache(state, { payload }) {
      return {
        ...state,
        houseMangeCache: payload,
      };
    },
    //床位管理缓存信息
    fetchBedMangeCache(state, { payload }) {
      return {
        ...state,
        bedMangeCache: payload,
      };
    },
    //区域信息
    saveArea(state, { payload }) {
      return {
        ...state,
        areaData: payload,
      };
    },
  },
};

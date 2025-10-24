import key from 'keymaster';
import {history} from 'umi';
import schema from '../components/RtDynamicDoc/components/BasicShop/schema';
import {uuid} from '../components/RtDynamicDoc/utils/tool';

const pointData = localStorage.getItem('userData') || "[]"
const pageConfig = localStorage.getItem('pageConfig') || "{}"

function overSave(name, data) {
  localStorage.setItem(name, JSON.stringify(data))
}

export default {
  namespace: 'editorModal',
  state: {
    pointData: JSON.parse(pointData),
    curPoint: null,
    sourcedata: [],
    pageConfig: JSON.parse(pageConfig),
    userPages: [],
    showGrid: false
  },
  reducers: {
    addPointData(state, {payload}) {
      console.log("addPointData")
      let pointData = [...state.pointData, payload]
      overSave('userData', pointData)
      // 组装editableEl
      const {config, h, type, category} = payload.item
      const editableEl = schema[type].editData
      return {
        ...state,
        pointData,
        curPoint: {...payload, item: {config, h, type, category, editableEl}}
      }
    },
    togglePointData(state, {payload}) {
      console.log("togglePointData", state, payload)
      // 组装editableEl
      const {config, h, type, category} = payload.item
      const editableEl = schema[type].editData
      return {
        ...state,
        curPoint: {...payload, item: {config, h, type, category, editableEl}}
      }
    },
    updatePointData(state, {payload}) {
      console.log("updatePointData")
      const pointData = state.pointData.map(item => {
        // 找到更新后元素对应的点
        const curNewPoint = payload.filter(v => v.i === item.id)[0];
        return {...item, point: curNewPoint || item.point}
      })
      overSave('userData', pointData)
      // 组装editableEl
      return {
        ...state,
        pointData
      }
    },
    modPointData(state, {payload}) {
      console.log("modPointData")
      const {id} = payload
      const pointData = state.pointData.map(item => {
        if (item.id === id) {
          return payload
        }
        return {...item}
      })
      overSave('userData', pointData)
      return {
        ...state,
        pointData,
      }
    },
    modPointVisible(state, {payload}) {
      console.log("modPointVisible")
      const {id, visible} = payload
      const pointData = state.pointData.map(item => {
        if (item.id === id) {
          return {...item, visible}
        }
        return {...item}
      })
      overSave('userData', pointData)
      return {
        ...state,
        pointData,
      }
    },
    changeLayerPointData(state, {payload}) {
      const {id, action} = payload
      const pointData = state.pointData.map(item => {
        if (item.id === id) {
          return {
            ...item,
            zIndex: action === 'top' ? ((item.zIndex || 0) + 1) : (item.zIndex > 0 ? item.zIndex - 1 : 0)
          }
        }
        return item
      })
      overSave('userData', pointData)
      return {
        ...state,
        pointData,
      }
    },
    copyPointData(state, {payload}) {
      const {id} = payload
      const pointData = []
      state.pointData.forEach(item => {
        pointData.push({...item})
        if (item.id === id) {
          pointData.push({...item, id: uuid(6, 10)})
        }
      })
      overSave('userData', pointData)

      return {
        ...state,
        pointData
      }
    },
    clearCurPointData(state) {
      return {
        ...state,
        curPoint: null
      }
    },
    keyboardCopyPointData(state) {
      if (state.curPoint) {
        const {id} = state.curPoint
        const pointData = []
        state.pointData.forEach(item => {
          pointData.push({...item})
          if (item.id === id) {
            pointData.push({...item, id: uuid(6, 10)})
          }
        })
        overSave('userData', pointData)

        return {
          ...state,
          pointData
        }
      }
      return state
    },
    keyboardDelPointData(state) {
      if (state.curPoint) {
        const {id} = state.curPoint
        const pointData = state.pointData.filter(item => item.id !== id)
        overSave('userData', pointData)
        return {
          ...state,
          pointData,
          curPoint: null
        }
      }
      return state
    },
    delPointData(state, {payload}) {
      const {id} = payload
      const pointData = state.pointData.filter(item => item.id !== id)
      overSave('userData', pointData)
      return {
        ...state,
        pointData,
        curPoint: null
      }
    },
    importTplData(state, {payload}) {
      const {pageConfig, tpl} = payload;
      // 计算导入模板的位置
      const btmPos = state.pointData.length ? Math.max(...state.pointData.map(item => item.point.y + item.point.h)) : 0;
      const newTpl = tpl.map(item => ({
        ...item,
        // *** 拼接editableEl
        item: {...item.item, editableEl: schema[item.item.type].editData},
        id: uuid(6, 10),
        point: {...item.point, y: item.point.y + btmPos}
      }))

      const newPointData = [...state.pointData, ...newTpl]
      const newPageConfig = pageConfig || state.pageConfig;

      overSave('userData', newPointData)
      overSave('pageConfig', newPageConfig)
      return {
        ...state,
        pointData: newPointData,
        pageConfig: newPageConfig,
        curPoint: null
      }
    },
    modePageConfig(state, {payload}) {
      overSave('pageConfig', payload)
      return {
        ...state,
        pageConfig: payload
      }
    },
    saveSourceData(state, {payload}) {
      return {
        ...state,
        sourcedata: payload
      }
    },
    addSourceData(state, {payload}) {
      return {
        ...state,
        sourcedata: [...state.sourcedata, payload]
      }
    },
    editSourceData(state, {payload}) {
      return {
        ...state,
        sourcedata: state.sourcedata.map(item => {
          return item.sourceId === payload.sourceId ? payload : item
        })
      }
    },
    delSourceData(state, {payload}) {
      return {
        ...state,
        sourcedata: state.sourcedata.filter(item => item.sourceId !== payload)
      }
    },
    clearSourceData(state) {
      return {
        ...state,
        sourcedata: []
      }
    },
    showGrid(state) {
      overSave('showGrid', !state.showGrid)
      return {
        ...state,
        showGrid: !state.showGrid
      }
    },
    clearAll(state) {
      overSave('userData', [])
      overSave('pageConfig', {})
      return {
        ...state,
        pointData: [],
        pageConfig: {},
        curPoint: null
      }
    }
  },
  effects: {
    // 更新一条数据模型信息
    // *modifyDataModel({ payload }, { call, put }) {
    //   const modifyDataModel = yield call(mesService.modifyDataModel, payload)
    //   const activate = yield call(mesService.activateModifiedTableDataModel, modifyDataModel.dataModelId)
    //   const responseMessage = yield call(mesService.getDetailDataModel, { dataModelId: activate.dataModelId, showDataModelFieldFlag: true })
    //   yield put({
    //     type: 'receiveDetailDataModel',
    //     payload: responseMessage && responseMessage
    //   })
    // },

    // 创建新页面
    * createNewPage({payload}, {call, put}) {
      yield put({
        type: 'clearAll'
      })
      history.push(`/editor?tid=${uuid(10, 16)}`)
    },
  },
  subscriptions: {
    setup({dispatch, history}) {
      return history.listen(({pathname, query}) => {
        // Subscription 语义是订阅，用于订阅一个数据源，然后根据条件 dispatch 需要的 action。数据源可以是当前的时间、
        // 服务器的 websocket 连接、keyboard 输入、geolocation 变化、history 路由变化等等
        // if (pathname !== '/dataModel/view') {
        //   dispatch({ type: 'initDetail', data: {} })
        // }
      })
    },
    keyEvent({dispatch, state}) {
      // 复制
      !window.dr_stop && key('⌘+c, ctrl+c', () => {
        dispatch({
          type: 'editorModal/keyboardCopyPointData'
        });
      })
      // 删除
      key('⌘+delete, ctrl+backspace', () => {
        !window.dr_stop && dispatch({
          type: 'editorModal/keyboardDelPointData'
        });
      })
      // 显示参考线
      key('⌘+k, ctrl+k', () => {
        dispatch({
          type: 'editorModal/showGrid'
        });
      })
      // 新建页面
      key('control+n, ctrl+n', () => {
        !window.dr_stop && dispatch({
          type: 'editorModal/createNewPage'
        });
      })
    }
  }
}

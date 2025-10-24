import type { Settings as LayoutSettings } from '@ant-design/pro-layout';
// import {SettingDrawer} from '@ant-design/pro-layout';
import { PageLoading } from '@ant-design/pro-layout';
import type { RunTimeLayoutConfig } from 'umi';
// import {message} from 'antd';
import { history, Link } from 'umi';
import RightContent from '@/components/RightContent';
// import Footer from '@/components/Footer';
import { APP_CONSTANT } from '@/constants.js';

import { BookOutlined, LinkOutlined } from '@ant-design/icons';
// import undoable, {StateWithHistory} from "redux-undo";
import { message } from 'antd';

// import { Reducer, AnyAction } from 'redux';
// import { createLogger } from 'redux-logger';

// import TagView from "@/components/TagView";

// import {currentUser as queryCurrentUser} from '@/services/bzf/user';
// import {queryMenuData} from '@/services/bzf/menu';
// import fixMenuItemIcon from './utils/fixMenuItemIcon';

message.config({
  duration: 6,
});

const isDev = process.env.NODE_ENV === 'development';
// const loginPath = '/user/login';

/** 获取用户信息比较慢的时候会展示一个 loading */
export const initialStateConfig = {
  loading: <PageLoading />,
};

/**
 * @see  https://umijs.org/zh-CN/plugins/plugin-initial-state
 * */
export async function getInitialState(): Promise<{
  settings?: Partial<LayoutSettings>;
  loading?: boolean;
}> {
  // 如果是登录页面，不执行
  // if (history.location.pathname !== loginPath) {
  //   return {
  //     settings: {},
  //   };
  // }
  return {
    settings: {},
  };
}

// ProLayout 支持的api https://procomponents.ant.design/components/layout
export const layout: RunTimeLayoutConfig = ({ initialState, setInitialState }) => {
  return {
    // menu: {
    //   // 每当 initialState?.currentUser?.userid 发生修改时重新执行 request
    //   params: initialState,
    //   // params, defaultMenuData
    //   request: async () => {
    //     // @ts-ignore
    //     return fixMenuItemIcon(initialState?.menuData);
    //   },
    // },
    navTheme: 'dark',
    menuHeaderRender: () => (
      <div className="ant-pro-global-header-logo" style={{ display: 'flex', alignItems: 'center' }}>
        {/* <img src={logo} alt="Logo" style={{ width: 32, height: 32, marginRight: 8 }} /> */}
        <span style={{ color: 'white', fontSize: 16 }}>统一数据管理平台</span>
      </div>
    ),
    
    rightContentRender: () => <RightContent />,
    disableContentMargin: false,
    // 水印
    // waterMarkProps: {
    //   content: initialState?.currentUser?.name,
    // },
    footerRender: () => null,
    onPageChange: () => {
      // const {location} = history;
      // 如果没有登录，重定向到 login
      // if (!initialState?.currentUser && location.pathname !== loginPath) {
      //   history.push(loginPath);
      // }
    },
    links: [],
    // menuItemRender: (menuItemProps, defaultDom) => {
    //   return (
    //     <Link to={menuItemProps.path ? menuItemProps.path : '#'}>
    //       {menuItemProps.icon && <RtIcon type={menuItemProps.icon.toString()}/>} {menuItemProps.name}
    //     </Link>
    //   )
    // },
    // subMenuItemRender: (subMenuITem) => {
    //   return (
    //     <>
    //           <span className="ant-pro-menu-item">
    //             <span role="img" className="anticon">
    //               {subMenuITem.icon && <RtIcon type={subMenuITem.icon.toString()}/>}
    //             </span>
    //             <span>
    //               {subMenuITem.name}
    //             </span>
    //           </span>
    //     </>
    //   )
    // },
    contentStyle: {
      // paddingTop: '0',
    },
    // 自定义 403 页面
    // unAccessible: <div>unAccessible</div>,
    // 增加一个 loading 的状态
    childrenRender: (children, props) => {
      // if (initialState?.loading) return <PageLoading />;
      return (
        <>
          {/*{initialState?.currentUser && location.pathname !== loginPath ? (*/}
          {/*  <TagView children={children} home="/welcome"/>*/}
          {/*) : (*/}
          {/*  children*/}
          {/*)}*/}
          {children}
          {/*{!props.location?.pathname?.includes('/login') && (*/}
          {/*  <SettingDrawer*/}
          {/*    enableDarkTheme*/}
          {/*    settings={initialState?.settings}*/}
          {/*    onSettingChange={(settings) => {*/}
          {/*      setInitialState((preInitialState) => ({*/}
          {/*        ...preInitialState,*/}
          {/*        settings,*/}
          {/*      }));*/}
          {/*    }}*/}
          {/*  />*/}
          {/*)}*/}
        </>
      );
    },
    ...initialState?.settings,
  };
};

// 响应拦截器
const responseInterceptor = async (response: any) => {
  // const data = await response.clone().json();
  // console.log(data, 'datadatadata', response);
  // if ('code' in data && (data.code.toString() === '2' || data.code.toString() === '3')) {
  //   sessionStorage.clear();
  //   history.push('/login');
  // }
  return response;
};

// @ts-ignore
const requestInterceptor = (url, options) => {
  const {
    location: {
      // @ts-ignore
      query: { tokenId },
    },
  } = history;
  // console.log('tokenId', tokenId, history, url);
  if (tokenId) {
    sessionStorage.setItem(APP_CONSTANT.TOKEN_KEY, tokenId);
    // sessionStorage.setItem('tokenId', 'bms_token_00f219cf-c836-4bae-95fd-a4154875ca96');
    options.headers = {
      ...options.headers,
      tokenId: tokenId,
      clientToken: '8fc6ad1e414549f683ffda7905b5a9fa',
    };
  } else {
    //  sessionStorage.setItem('tokenId', 'bms_token_00f219cf-c836-4bae-95fd-a4154875ca96');
    options.headers = {
      ...options.headers,
      tokenId: sessionStorage.getItem(APP_CONSTANT.TOKEN_KEY),
      clientToken: '8fc6ad1e414549f683ffda7905b5a9fa',
    };
  }
  return { url, options };
};

// @ts-ignore
const changeLoginPathRequestInterceptor = (url, options) => {
  if (process.env.NODE_ENV === 'development' && url.includes('/bzf-center-system/')) {
    const newUrl = url.replace('/dev/', '/login-dev/');
    return { url: newUrl, options };
  }
};

export const request = {
  errorConfig: {
    adaptor: (resData: any) => {
      return {
        ...resData,
        success: resData.code == 1,
        errorCode: resData.code,
        errorMessage: resData.msg,
        showType: 0,
      };
    },
  },
  requestInterceptors: [requestInterceptor, changeLoginPathRequestInterceptor],
  responseInterceptors: [responseInterceptor],
};

// //拦截器-请求前拦截
// const authHeaderInterceptor = (url: string, options: any) => {
//   const o = options;
//   //如果不是登陆页 headers里添加 username
//   //headers 里面的内容是和后端协商好的
//   if (history.location.pathname !== loginPath) {
//     o.headers = {
//       // ...options.headers,
//       'St2-Api-Key': 'NjY4MjkwMGMwZWRiYmRkODViNjBi',
//       'username': localStorage.getItem('userToken'),
//     };
//     return {
//       options: o
//     }
//   }
//   o.headers = {
//     'St2-Api-Key': 'NjY4MjkwMGMwZWRiYmRkODV',
//   };
//   return {
//     options: o
//   }
// }
// //拦截器-响应后拦截
// const commomResponseInterceptors = async (response: any, options: any) => {
//   const res = await response.clone().json(); //这里是关键，获取所有接口请求成功之后的数据
//   console.log(res);
//   if (res?.result) {
//     const {sacpresult, sucess} = res.result;
//     if (sucess) {
//       return sacpresult;
//     } else {
//       message.error(res.result.sacpinfo || 'Error')
//     }
//   }
//   return response
// };
// export const request = {
//   // 统一错误处理
//   // 当后端接口不满足该规范的时候你需要通过该配置把后端接口数据转换为该格式，
//   // 该配置只是用于错误处理，不会影响最终传递给页面的数据格式
//   // errorConfig: {
//   //   adaptor: (resData: any) => {
//   //     console.log(resData)
//   //     return {
//   //       ...resData,
//   //       success: resData.code === 200,
//   //       errorMessage: resData.message,
//   //     };
//   //   }
//   // },
//   // 新增自动添加AccessToken的请求前拦截器
//   requestInterceptors: [authHeaderInterceptor],
//   responseInterceptors: [commomResponseInterceptors]
// }

// export const dva = {
//   config: {
//     [process.env.NODE_ENV === 'development' ? 'onAction' : '']: createLogger(),
//     onError(e: Error) {
//       message.error(e.message, 3);
//     },
//     onReducer: (reducer: Reducer<any, AnyAction>) => {
//       let undoReducer = undoable(reducer);
//       return function(state: StateWithHistory<any>, action: AnyAction) {
//         let newState = undoReducer(state, action);
//         let router = newState.present.router ? newState.present.router : newState.present.routing;
//         return { ...newState, router: router };
//       };
//     },
//   },
// };

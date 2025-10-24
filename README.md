<!-- <h1 align="center">公租房商业系统(bzf-business-system-ui)</h1> -->
<h1 align="center">一体化运营管理平台(bzf-business-system-ui)</h1>

<div align="center">
  开箱即用的中台前端/设计解决方案。
</div>

- 测试地址：[公租房商业系统](http://172.16.17.122:8080/)
- 项目地址：[公租房商业系统](https://code.bonc.com.cn/technologycenter/bj-bzf/web/bzf-system-signing-ui.git)
- 项目分支：dev
- Node版本：>=16.0.0
- 启动：yarn start / npm run start
- 系统开发端口：9090


## yarn 添加国内镜像

```aidl
view .yarnrc （windows 在你的用户目录找到 .yarnrc 的文件）

#添加以下内容

registry "https://registry.npm.taobao.org"
chromedriver_cdnurl "https://cdn.npm.taobao.org/dist/chromedriver"
electron_mirror "https://npm.taobao.org/mirrors/electron/"
phantomjs_cdnurl "http://cnpmjs.org/downloads"
profiler_binary_host_mirror "https://npm.taobao.org/mirrors/node-inspector/"
sass_binary_site "https://npm.taobao.org/mirrors/node-sass/"
sqlite3_binary_host_mirror "https://foxgis.oss-cn-shanghai.aliyuncs.com/"

```

## 目录结构

```aidl
├── config                   # umi 配置，包含路由，构建等配置
├── mock                     # 本地模拟数据
├── public
│   └── favicon.png          # Favicon
├── src
│   ├── assets               # 本地静态资源
│   ├── components           # 业务通用组件
│   ├── e2e                  # 集成测试用例
│   ├── layouts              # 通用布局
│   ├── models               # 全局 dva model
│   ├── pages                # 业务页面入口和常用模板
│   ├── services             # 后台接口服务
│   ├── utils                # 工具库
│   ├── locales              # 国际化资源
│   ├── global.less          # 全局样式
│   └── global.ts            # 全局 JS
├── tests                    # 测试工具
├── README.md
└── package.json
```

## 页面代码结构推荐

```aidl
src
├── components
└── pages
    ├── Welcome        // 路由组件下不应该再包含其他路由组件，基于这个约定就能清楚的区分路由组件和非路由组件了
    |   ├── components // 对于复杂的页面可以再自己做更深层次的组织，但建议不要超过三层
    |   ├── Form.tsx
    |   ├── index.tsx  // 页面组件的代码
    |   └── index.less // 页面样式
    ├── Order          // 路由组件下不应该再包含其他路由组件，基于这个约定就能清楚的区分路由组件和非路由组件了
    |   ├── index.tsx
    |   └── index.less
    ├── User
    |   ├── components // group 下公用的组件集合
    |   ├── Login      // group 下的页面 Login
    |   ├── Register   // group 下的页面 Register
    |   └── util.ts    // 这里可以有一些共用方法之类，不做推荐和约束，看业务场景自行做组织
    └── *              // 其它页面组件代码
```

## 页面拦截器

在app.ts文件中 export request方法
```aidl

//拦截器-请求前拦截
const authHeaderInterceptor = (url: string, options: any) => {
  const o = options;
  //如果不是登陆页 headers里添加 username
  //headers 里面的内容是和后端协商好的
  if (history.location.pathname !== loginPath) {
    o.headers = {
      // ...options.headers,
      'St2-Api-Key': 'NjY4MjkwMGMwZWRiYmRkODViNjBi',
      'username': localStorage.getItem('userToken'),
    };
    return {
      options: o
    }
  }
  o.headers = {
    'St2-Api-Key': 'NjY4MjkwMGMwZWRiYmRkODV',
  };
  return {
    options: o
  }
}
//拦截器-响应后拦截
const commomResponseInterceptors = async (response: any, options: any) => {
  const res = await response.clone().json(); //这里是关键，获取所有接口请求成功之后的数据
  console.log(res);
  if (res?.result) {
    const {sacpresult, sucess} = res.result;
    if (sucess) {
      return sacpresult;
    } else {
      message.error(res.result.sacpinfo || 'Error')
    }
  }
  return response
};

export const request = {
  // 统一错误处理
  // 当后端接口不满足该规范的时候你需要通过该配置把后端接口数据转换为该格式，
  // 该配置只是用于错误处理，不会影响最终传递给页面的数据格式
  // errorConfig: {
  //   adaptor: (resData: any) => {
  //     console.log(resData)
  //     return {
  //       ...resData,
  //       success: resData.code === 200,
  //       errorMessage: resData.message,
  //     };
  //   }
  // },
  // 新增自动添加AccessToken的请求前拦截器
  requestInterceptors: [authHeaderInterceptor],
  responseInterceptors: [commomResponseInterceptors]
}

```

## 常见错误及解决办法

## 特性

## 模板

```
- Dashboard
  - 分析页
  - 监控页
  - 工作台
- 表单页
  - 基础表单页
  - 分步表单页
  - 高级表单页
- 列表页
  - 查询表格
  - 标准列表
  - 卡片列表
  - 搜索列表（项目/应用/文章）
- 详情页
  - 基础详情页
  - 高级详情页
- 用户
  - 用户中心页
  - 用户设置页
- 结果
  - 成功页
  - 失败页
- 异常
  - 403 无权限
  - 404 找不到
  - 500 服务器出错
- 帐户
  - 登录
  - 注册
  - 注册成功
```

## 使用

```bash
$ mkdir <your-project-name>
$ cd <your-project-name>
$ yarn create umi  # or npm create umi

# Choose ant-design-pro:
 Select the boilerplate type (Use arrow keys)
❯ ant-design-pro  - Create project with an layout-only ant-design-pro boilerplate, use together with umi block.
  app             - Create project with a simple boilerplate, support typescript.
  block           - Create a umi block.
  library         - Create a library with umi.
  plugin          - Create a umi plugin.

$ git init
$ npm install
$ npm start         # visit http://localhost:8000
```

## 支持环境

现代浏览器及 IE11。

| IE / Edge | Firefox | Chrome | Safari | Opera |
| --- | --- | --- | --- | --- |
| IE11, Edge | last 2 versions | last 2 versions | last 2 versions | last 2 versions |

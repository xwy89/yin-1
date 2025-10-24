// https://umijs.org/config/
import { defineConfig } from 'umi';
import path, { join } from 'path';

import defaultSettings from './defaultSettings';
import proxy from './proxy';
import routes from './routes';

const { REACT_APP_ENV, NODE_ENV } = process.env;
// const staticDir = 'static';

let base = NODE_ENV == 'production' ? '/business-manage-web/' : '/';
// let base = NODE_ENV == 'production' ? '/bzf-system-signing/' : '/';
// let base = NODE_ENV == 'production' ? '/bzf-system-signing-1230/' : '/';
console.log('------------', REACT_APP_ENV, base);
const isProduction = NODE_ENV == 'production' ? true : false;
function getExtraBabelPlugins(isProduction: boolean): any[] {
  // 定义开发环境中使用的额外插件
  const devPlugins = [['transform-remove-console']];

  // 根据环境变量返回相应的插件列表
  if (isProduction) {
    // 生产环境中不添加额外插件
    return [];
  } else {
    // 开发环境中返回开发插件列表
    return devPlugins;
  }
}
export default defineConfig({
  define: {
    // APP_API_PREFIX: 'http://10.0.9.112:8081',//超融合环境
    // APP_API_PREFIX: 'http://172.16.52.141:8081',//生产环境
    // APP_API_PREFIX: 'http://172.16.17.119:8114',//开发环境
    APP_API_PREFIX: '', //不要修改此处，无其他特殊要求，打包部署用他
    APP_PUBLIC_PREFIX: base, //public文件获取前缀
    ENV: 'prod',
  },
  antd: {},
  productionSourceMap: false,
  extraBabelPlugins: [
    ...getExtraBabelPlugins(!isProduction), // 注意这里反向使用了isProduction，保持原逻辑不变
  ],
  dva: {
    hmr: true,
  },
  layout: {
    locale: true,
    siderWidth: 208,
    ...defaultSettings,
  },
  locale: {
    default: 'zh-CN',
    antd: true,
    baseNavigator: true,
  },
  dynamicImport: {
    loading: '@ant-design/pro-layout/es/PageLoading',
  },
  targets: {
    ie: 11,
  },
  routes,
  theme: {
    'root-entry-name': 'variable',
  },
  esbuild: {},
  title: false,
  ignoreMomentLocale: true,
  proxy: proxy[REACT_APP_ENV || 'dev'],
  manifest: {
    // basePath: './',
  },

  hash: true,

  base: base,
  publicPath: base,

  fastRefresh: {},
  openAPI: [
    {
      requestLibPath: "import { request } from 'umi'",
      // 或者使用在线的版本
      // schemaPath: "https://gw.alipayobjects.com/os/antfincdn/M%24jrzTTYJN/oneapi.json"
      schemaPath: join(__dirname, 'oneapi.json'),
      mock: false,
    },
    {
      requestLibPath: "import { request } from 'umi'",
      schemaPath: 'https://gw.alipayobjects.com/os/antfincdn/CA1dOm%2631B/openapi.json',
      projectName: 'swagger',
    },
  ],
  nodeModulesTransform: { type: 'none' },

  alias: {
    components: path.resolve(__dirname, 'src/components/'),
    utils: path.resolve(__dirname, 'src/utils/'),
    assets: path.resolve(__dirname, 'src/assets/'),
    services: path.resolve(__dirname, 'src/services/'),
  },

  mfsu: false,
  webpack5: {},
  // exportStatic: {},

  copy: [{ from: 'lib', to: 'lib' }],
  // headScripts: [{ src: '/lib/config/config.js', type: 'text/javascript' }],
});

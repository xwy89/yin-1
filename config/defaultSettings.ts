import { Settings as LayoutSettings } from '@ant-design/pro-layout';

const { NODE_ENV } = process.env;
// const staticDir = 'static';
console.log('------------', NODE_ENV, process.env.NODE_ENV);

const Settings: LayoutSettings & {
  pwa?: boolean;
  logo?: string;
} = {
  navTheme: 'light',
  headerRender: false,
  // menuRender: NODE_ENV == 'production' ? false : true, //部署生产环境需要放开
  // 拂晓蓝
  primaryColor: '#1890ff',
  layout: 'mix',
  contentWidth: 'Fluid',
  fixedHeader: false,
  fixSiderbar: false,
  colorWeak: false,
  // title: '公租房商业系统',
  title: '',
  pwa: false,
  logo: '',
  iconfontUrl: '',
  menu: {
    locale: false,
  },
};

// if (NODE_ENV == 'production') {
//   Settings.menuRender = false;
// }

export default Settings;

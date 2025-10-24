// https://umijs.org/config/
import {defineConfig} from 'umi';

export default defineConfig({
  define: {
    APP_API_PREFIX: '',
    ENV: 'dev',
  },

  plugins: [
    // https://github.com/zthxxx/react-dev-inspector
    'react-dev-inspector/plugins/umi/react-inspector',
  ],
  // https://github.com/zthxxx/react-dev-inspector#inspector-loader-props
  inspectorConfig: {
    exclude: [],
    babelPlugins: [],
    babelOptions: {},
  },
  styles:[
  ],
  headScripts: [
    // {src: '/js/mung-local-config.js'},
    // {src: '/js/base64.js'},
    // {src: '/js/jsbn.js'},
    // {src: '/js/jsbn2.js'},
    // {src: '/js/prng4.js'},
    // {src: '/js/rng.js'},
    // {src: '/js/rsa.js'},
    // {src: '/js/rsa2.js'},
    // {
    //   content: `window._AMapSecurityConfig = {securityJsCode:'4134fc88e6ef7f4bfdd7a76ff90a3e79'}`,
    //   type: 'text/javascript',
    // },
    // {src: 'https://webapi.amap.com/maps?v=1.4.15&key=b3d758a9e157c76c9e0a6d6d66bdd65b', type: 'text/javascript'},
  ],
  externals: {AMap: 'window.AMap'},
});

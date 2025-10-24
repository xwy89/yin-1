/**
 * 在生产环境 代理是无法生效的，所以这里没有生产环境的配置
 * -------------------------------
 * The agent cannot take effect in the production environment
 * so there is no configuration of the production environment
 * For details, please see
 * https://pro.ant.design/docs/deploy
 */
export default {
  dev: {
    // http://172.17.5.233:8120//api/bzf-business-contract-630/doc.html
    // http://172.17.5.233:8120//api/business-manage-web/doc.html
    '/api/bzf-business-contract-630/': {
      target: 'http://172.17.5.233:8120/',
      // target: 'http://172.16.34.128:15400',
      changeOrigin: true,
      // pathRewrite: { '^/api': '' },
    },
    // localhost:8000/api/** -> https://preview.pro.ant.design/api/**
    '/api/bzf-business-housing-630/': {
      // 要代理的地址
      target: 'http://172.17.5.233:8120/',
      // target: 'http://172.16.34.128:15350/',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: { '^/api': '' },
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    '/api/bzf-business-payment-630/': {
      // 要代理的地址
      target: 'http://172.17.5.233:8120/',
      // target: 'http://172.16.34.128:15350/',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: { '^/api': '' },
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },

    '/api/bzf-business-customer-630/': {
      // target: 'http://172.16.17.119:8888/',
      target: 'http://172.17.5.233:8120/',
      changeOrigin: true,
      // pathRewrite: { '^/api': '' },
    },
    '/api/bzf-system-commercial/': {
      // 要代理的地址
      // target: 'http://172.16.17.119:8114',
      target: 'http://172.16.17.119:8114',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      pathRewrite: { '^/api': '' },
    },
    '/api/bzf-business-geographic/': {
      // 要代理的地址
      target: 'http://172.17.5.233:8120/',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: {'^/api-docs': ''},
    },
    '/api/mcp-file/': {
      // 要代理的地址
      //target: 'http://172.16.17.119:8114',
      target: 'http://172.17.5.233:8888',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      pathRewrite: { '^/api': '' },
    },
    '/api/ncyxaxb-backend/': {
      // 要代理的地址
      // target: 'http://172.16.34.128:15530/',
      target: 'http://172.17.5.233:8120//', // 超融合
      // target: 'http://172.17.5.233:8120/', // 超融合测试
      // target: 'http://192.168.0.115:15530/',
      // target: 'http://192.168.31.138:15530/',
      // target: 'http://tbh.natapp1.cc',
      // target: 'http://172.16.17.122:15370',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: { '^/api': '' }, // 超融合
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    '/api/bzf-business-furniture-appliances/': {
      // 要代理的地址
      // target: 'http://172.16.34.128:15530/',
      target: 'http://172.17.5.233:8120//', // 超融合
      // target: 'http://192.168.0.115:15530/',
      // target: 'http://192.168.31.138:15530/',
      // target: 'http://tbh.natapp1.cc',
      // target: 'http://172.16.17.122:15370',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: { '^/api': '' }, // 超融合
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    // 续租
    '/api/bzf-system-renewal/': {
      // 租户信息字典要代理的地址
      // target: 'http://172.16.34.128:15500/',
      target: 'http://172.17.5.233:8120//', // 超融合
      changeOrigin: true,
      // pathRewrite: { '^/api': '' }, // 超融合
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    '/api/bzf-business-tenant-collection/': {
      // 租户信息字典要代理的地址
      target: 'http://172.16.17.119:8114/',
      changeOrigin: true,
      // pathRewrite: { '^/api': '' },
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    '/api/bzf-business-message/': {
      // 要代理的地址
      target: 'http://172.17.5.233:8120//', //超融合开发环境代理
      // target: 'http://172.16.17.122:15308/',
      changeOrigin: true,
      // pathRewrite: { '^/api': '' },
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    '/api/bzf-business-file/': {
      // 要代理的地址
      target: 'http://172.17.5.233:8888',
      changeOrigin: true,
      pathRewrite: { '^/api/bzf-business-file/': '' },
    },
    '/api/bzf-business-viewhouse/': {
      // 要代理的地址
      target: 'http://172.16.17.119:8114',
      // target: 'http://172.16.17.122:15366',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    '/api/bzf-system-checkin/': {
      // 要代理的地址
      target: 'http://172.16.17.119:8114',
      // target: 'http://172.16.17.122:15366',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    '/api/bzf-system-busisigning-915/': {
      // 要代理的地址
      target: 'http://172.17.5.233:8120/',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    '/api/bzf-system-withdrawal-915/': {
      // 要代理的地址
      target: 'http://172.17.5.233:8120/',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
    '/api/bzf-business-signature-630/': {
      // 要代理的地址
      target: 'http://172.17.5.233:8120/',
      // 配置了这个可以从 http 代理到 https
      // 依赖 origin 的功能可能需要这个，比如 cookie
      changeOrigin: true,
      // pathRewrite: {'^APP_API_PREFIX': ''},
    },
  },
  test: {
    '/api/': {
      target: 'https://proapi.azurewebsites.net',
      changeOrigin: true,
      pathRewrite: { '^': '' },
    },
  },
  pre: {
    '/api/': {
      target: 'your pre url',
      changeOrigin: true,
      pathRewrite: { '^': '' },
    },
  },
};

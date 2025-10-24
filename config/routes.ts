import route from 'mock/route';

export default [
  {
    path: '/standard',
    name: '标准管理',
    routes: [
      {
        path: '/standard/model',
        name: '模型设计',
        // icon: 'smile',
        component: './standard/model',
      },
      {
        path: '/standard/dictionary',
        name: '数据字典',
        // icon: 'smile',
        component: './standard/dictionary',
      },
      {
        path: '/standard/vocabulary',
        name: '词汇管理',
        // icon: 'smile',
        component: './standard/vocabulary',
      },
      {
        path: '/standard/norm',
        name: '指标管理',
        // icon: 'smile',
        component: './standard/norm',
      },
    ],
  },

  {
    path: '/collection',
    name: '数据采集',
    routes: [
      {
        path: '/collection/interface',
        name: '接口开发',
        component: './collection/interface',
      },

      {
        path: '/collection/flume',
        name: 'flume采集',
      },
      {
        path: '/collection/liveStreaming',
        name: '实时流',
      },
    ],
  },

  {
    path: '/development',
    name: '数据开发',
    routes: [
      {
        path: '/development/dataModeling',
        name: '模型实例化',
        // icon: 'smile',
        component: './development/dataModeling',
      },
      {
        path: '/development/hua',
        name: '实时计算',
        // icon: 'smile',
      },
      {
        path: '/development/liu',
        name: '工作流',
        // icon: 'smile',
      },
    ],
  },

  {
    path: '/peek',
    name: '数据查询',
    routes: [
      {
        path: '/peek/businessView',
        name: '业务视图',
        // icon: 'smile',
        component: './development/businessView',
      },
      {
        path: '/peek/knowledgeGraph',
        name: '知识总览',
        // icon: 'smile',
        component: './peek/knowledgeGraph',
      },
      {
        path: '/peek/search',
        name: '在线查询',
        // icon: 'smile',
        component: './peek/search',
      },
      // {
      //   path: '/peek/queryColumn',
      //   name: '在线查询',
      //   // icon: 'smile',
      //   component: './peek/search/queryColumn',
      // },
      // {
      //   path: '/peek/multipleDimensions',
      //   name: '在线查询',
      //   // icon: 'smile',
      //   component: './peek/search/multipleDimensions',
      // },
      {
        path: '/peek/numerical',
        name: '指标助手',
        component: './numerical',
      },
      {
        path: '/peek/table',
        name: '数据报表',
        // icon: 'smile',
        component: './standard/table',
      },
    ],
  },
  {
    path: '/resourceManagement',
    name: '资源管理',
    routes: [
      {
        path: '/resourceManagement/source',
        name: '数据源管理',
        // icon: 'smile',
        component: './standard/source',
      },
    ],
  },
  // 数据脱敏
  // 权限管理

  {
    path: '/securityControl',
    name: '安全管控',
    routes: [
      {
        path: '/securityControl/dataEncryption',
        name: '数据加密',
        // icon: 'smile',
      },
      {
        path: '/securityControl/mask',
        name: '数据脱敏',
        // icon: 'smile',
        component: './standard/mask',
      },
      {
        path: '/securityControl/jurisdiction',
        name: '权限管理',
        // icon: 'smile',
        component: './standard/jurisdiction',
      },
    ],
  },
  {
    path: '/systemManagement',
    name: '系统管理',
    routes: [
      {
        path: '/systemManagement/userManagement',
        name: '个人中心',
      },
      {
        path: '/systemManagement/roleManagement',
        name: '告警配置',
      },
      {
        path: '/systemManagement/permissionManagement',
        name: '系统公告',
      },
      {
        path: '/systemManagement/building',
        name: '日志查询',
        // icon: 'smile',
        component: './development/building',
      },
    ],
  },
];


// export default [
//   {
//     path: '/dataGathering',
//     name: '数据采集管理',
//     routes: [
//       {
//         path: '/dataGathering/distribution',
//         name: '数据资源配置',
//       },
//       {
//         path: '/dataGathering/CollectionAndExchange',
//         name: '采集交换',
//       },
//       {
//         path: '/dataGathering/taskScheduling',
//         name: '任务调度',
//       },
//       {
//         path: '/dataGathering/scheduleMonitoring',
//         name: '调度监控',
//       },
//       {
//         path: '/dataGathering/spatialAlert',
//         name: '空间告警',
//       },
//     ],
//   },
//   {
//     path: '/dataModelManagement',
//     name: '数据模型管理',
//     routes: [
//       {
//         path: '/dataModelManagement/fieldStandard',
//         name: '数据模型字段标准',
//       },
//       {
//         path: '/dataModelManagement/namingStandard',
//         name: '数据模型命名标准',
//       },
//       {
//         path: '/dataModelManagement/dataDictionary',
//         name: '数据字典',
//       },
//       {
//         path: '/dataModelManagement/visualModeling',
//         name: '可视化建模',
//       },
//       {
//         path: '/dataModelManagement/storageCycle',
//         name: '存储周期管理',
//       },
//       {
//         path: '/dataModelManagement/dataLineage',
//         name: '数据血缘关系',
//       },
//     ],
//   },
//   {
//     path: '/indicatorManagement',
//     name: '指标管理',
//     routes: [
//       {
//         path: '/indicatorManagement/commonVocabulary',
//         name: '常用词汇管理',
//       },
//       {
//         path: '/indicatorManagement/indicatorSpecification',
//         name: '指标规范',
//       },
//       {
//         path: '/indicatorManagement/indicatorClassification',
//         name: '指标分类',
//       },
//       {
//         path: '/indicatorManagement/indicatorDevelopment',
//         name: '指标开发',
//       },
//     ],
//   },
//   {
//     path: '/dataSecurityManagement',
//     name: '数据安全管理',
//     routes: [
//       {
//         path: '/dataSecurityManagement/ruleManagement',
//         name: '规则管理',
//       },
//       {
//         path: '/dataSecurityManagement/userPermission',
//         name: '用户权限管理',
//       },
//       {
//         path: '/dataSecurityManagement/workOrder',
//         name: '工单管理',
//       },
//       {
//         path: '/dataSecurityManagement/hostManagement',
//         name: '主机管理',
//       },
//     ],
//   },
//   {
//     path: '/dataCube',
//     name: '数据魔方',
//     routes: [
//       {
//         path: '/dataCube/intelligentQuery',
//         name: '智能查数',
//       },
//       {
//         path: '/dataCube/templateQuery',
//         name: '模板取数',
//       },
//       {
//         path: '/dataCube/dataQ&A',
//         name: '数据问答',
//       },
//       {
//         path: '/dataCube/reportManagement',
//         name: '报表管理',
//       },
//     ],
//   },
// ];
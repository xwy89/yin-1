import { Input, Tree } from 'antd';
import type { DataNode } from 'antd/es/tree';
import React, { forwardRef, useState } from 'react';

const { Search } = Input;
const treeData: DataNode[] = [
  {
    title: '日志分类',
    key: 'jlbass',
    children: [
      {
        title: '登录日志',
        key: 'jlbass-tables',
        // 不再包含初始子节点，让其动态加载
      },
      {
        title: '视图日志',
        key: 'jlbass-views',
        children: [], // 视图列表
      },
      {
        title: '在线查询日志',
        key: 'jlbass-functions',
        children: [], // 函数列表
      },
      {
        title: '对话查询日志',
        key: 'jlbass-functions',
        children: [], // 函数列表
      },

      {
        title: '日志分析',
        key: 'jlbass-procedures',
        children: [], // 过程列表
      },
    ],
  },
  // 其他库...
];

const App: React.FC<{ showTab: any; ref: any }> = forwardRef(({ showTab }, ref) => {
  return (
    <div>
      <Search style={{ marginBottom: 8 }} placeholder="输入关键字进行过滤" />
      <Tree
        treeData={treeData}
        defaultExpandAll
        onSelect={() => {
          showTab(false);
        }}
      />
    </div>
  );
});

export default App;

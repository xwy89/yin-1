import { Input, Tree } from 'antd';
import type { DataNode } from 'antd/es/tree';
import React, { useMemo, useState } from 'react';

const { Search } = Input;

const treeData: DataNode[] = [
  {
    title: '业务视图',
    key: '0-0',
    children: [
      {
        title: '测试库',
        key: '0-0-0',
        children: [
          {
            title: 'TEST01',
            key: '0-0-0-0',
          },
          
        ],
      },
     
    ],
  },
];
const App: React.FC = () => {
  return (
    <div>
      <Search style={{ marginBottom: 8 }} placeholder="输入关键字进行过滤" />
      <Tree treeData={treeData} defaultExpandAll />
    </div>
  );
};

export default App;

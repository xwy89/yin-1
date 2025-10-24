// tree.tsx
import { Input, Tree } from 'antd';
import type { DataNode } from 'antd/es/tree';
import React, { forwardRef, useState, useEffect } from 'react';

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
            children: [
              {
                title: 'DM_VIEW_USER_CALL',
                key: '0-0-0-0-0',
              },
              {
                title: 'DM_VIEW_ACCT_INFO',
                key: '0-0-0-0-1',
              },
              {
                title: 'DM_VIEW_PRC_UPGRADE',
                key: '0-0-0-0-2',
              },
            ],
          },
        ],
      },
    ],
  },
];

interface TreeComponentProps {
  callBack?: any;
  onNodeSelect?: (selectedKeys: React.Key[], info: any, selectedNodeTitles: string[]) => void;
}

// 递归查找节点标题的辅助函数
const findNodeTitles = (nodes: DataNode[], keys: React.Key[]): string[] => {
  const titles: string[] = [];
  
  const findTitles = (nodeList: DataNode[]) => {
    nodeList.forEach(node => {
      if (keys.includes(node.key)) {
        titles.push(node.title as string);
      }
      if (node.children) {
        findTitles(node.children);
      }
    });
  };
  
  findTitles(nodes);
  return titles;
};

// 递归查找单个节点
const findNodeByKey = (nodes: DataNode[], key: React.Key): DataNode | null => {
  for (const node of nodes) {
    if (node.key === key) {
      return node;
    }
    if (node.children) {
      const found = findNodeByKey(node.children, key);
      if (found) {
        return found;
      }
    }
  }
  return null;
};

const App = forwardRef<HTMLDivElement, TreeComponentProps>(({ callBack, onNodeSelect }, ref) => {
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);
  const [autoExpandParent, setAutoExpandParent] = useState<boolean>(true);
  const [searchValue, setSearchValue] = useState<string>('');

  const onExpand = (expandedKeysValue: React.Key[]) => {
    setExpandedKeys(expandedKeysValue);
    setAutoExpandParent(false);
  };

  const onTreeSelect = (selectedKeys: React.Key[], info: any) => {
    console.log('onSelect', selectedKeys, info);
    
    // 获取选中节点的标题
    const selectedNodeTitles: string[] = [];
    selectedKeys.forEach(key => {
      const node = findNodeByKey(treeData, key);
      if (node) {
        selectedNodeTitles.push(node.title as string);
      }
    });
    
    console.log('选中的节点标题:', selectedNodeTitles);
    callBack(selectedNodeTitles)
    // 也可以使用之前的辅助函数
    // const selectedNodeTitles = findNodeTitles(treeData, selectedKeys);
    
    if (onNodeSelect) {
      onNodeSelect(selectedKeys, info, selectedNodeTitles);
    }
  };

  return (
    <div ref={ref}>
      <Tree
        onExpand={onExpand}
        expandedKeys={expandedKeys}
        autoExpandParent={autoExpandParent}
        treeData={treeData}
        onSelect={onTreeSelect}
      />
    </div>
  );
});

App.displayName = 'TreeComponent';

export default App;
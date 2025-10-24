import { Tree, Input } from 'antd';
import React, { useState, forwardRef } from 'react';

interface DataNode {
  title: string;
  key: string;
  isLeaf?: boolean;
  children?: DataNode[];
}

const initTreeData: DataNode[] = [
  {
    title: '测试库Gbase01',
    key: 'jlbass',
    children: [
      {
        title: '表',
        key: 'jlbass-tables',
        // 不再包含初始子节点，让其动态加载
      },
      {
        title: '视图',
        key: 'jlbass-views',
        children: [], // 视图列表
      },
      {
        title: '函数',
        key: 'jlbass-functions',
        children: [], // 函数列表
      },
      {
        title: '过程',
        key: 'jlbass-procedures',
        children: [], // 过程列表
      },
      {
        title: '包',
        key: 'jlbass-packages',
        children: [], // 包列表
      },
      {
        title: '序列',
        key: 'jlbass-sequences',
        children: [], // 序列列表
      },
    ],
  },
  // 其他库...
  {
    title: '测试库MySql01',
    key: 'jlbdizh',
    children: [],
  },
  {
    title: '测试Gbase02',
    key: 'jlbdisij库',
    children: [],
  },
];

// It's just a simple demo. You can use tree map to optimize update perf.
const updateTreeData = (list: DataNode[], key: React.Key, children: DataNode[]): DataNode[] =>
  list.map((node) => {
    if (node.key === key) {
      return {
        ...node,
        children,
      };
    }
    if (node.children) {
      return {
        ...node,
        children: updateTreeData(node.children, key, children),
      };
    }
    return node;
  });

const App: React.FC<{ setValue: any; ref: any }> = forwardRef(({ setValue }, ref) => {
  const [treeData, setTreeData] = useState(initTreeData);

  const onLoadData = (treeNode: any) => {
    return new Promise((resolve) => {
      if (treeNode.children) {
        resolve();
        return;
      }

      // 模拟异步加载数据
      setTimeout(() => {
        let key = treeNode.key; // 使用 treeNode.key
        let newData: DataNode[] = [];

        if (key === 'jlbass-tables') {
          // 动态加载表节点
          newData = [
            {
              title: 'FIN_D_BP_NET_PROFIT‌',
              key: 'FIN_D_BP_NET_PROFIT‌',
              isLeaf: false, // 表节点不是叶子节点
            },
            {
              title: 'FIN_D_BP_TOTAL_REVENUE',
              key: 'FIN_D_BP_TOTAL_REVENUE',
              isLeaf: false, // 表节点不是叶子节点
            },

            {
              title: 'FIN_D_BP_SALES_EXPENSES',
              key: 'FIN_D_BP_SALES_EXPENSES',
              isLeaf: false, // 表节点不是叶子节点
            },
            {
              title: 'FIN_M_BP_TAXES_SURCHARGES',
              key: 'FIN_M_BP_TAXES_SURCHARGES',
              isLeaf: false, // 表节点不是叶子节点
            },
            {
              title: 'FIN_M_COE_PARTERAUTHEMSG',
              key: 'FIN_M_COE_PARTERAUTHEMSG',
              isLeaf: false, // 表节点不是叶子节点
            },
            {
              title: 'FIN_D_SSC_CSSBUSIDATA_INFO',
              key: 'FIN_D_SSC_CSSBUSIDATA_INFO',
              isLeaf: false, // 表节点不是叶子节点
            },
            // 更多表...
          ];
        }
        // 处理表节点的子节点加载（即加载字段）
        else if (key === 'FIN_D_BP_NET_PROFIT‌') {
          // 加载 _202202 表的字段
          newData = [
            { title: 'date_id', key: 'date_id', isLeaf: true },
            { title: 'area_code', key: 'area_code', isLeaf: true },
            { title: 'total_revenue', key: 'total_revenue', isLeaf: true },
            { title: 'operating_cost', key: 'operating_cost', isLeaf: true },
            { title: 'sales_expenses', key: 'sales_expenses', isLeaf: true },
            { title: 'admin_expenses', key: 'admin_expenses', isLeaf: true },
            { title: 'finance_expenses', key: 'finance_expenses', isLeaf: true },

            { title: 'taxes_surcharges', key: 'taxes_surcharges', isLeaf: true },
            { title: 'other_income', key: 'other_income', isLeaf: true },
          ];
        } else if (key === '_20220228') {
          // 加载 _20220228 表的字段
          newData = [
            { title: 'FIELD1', key: 'FIELD1', isLeaf: true },
            { title: 'FIELD2', key: 'FIELD2', isLeaf: true },
            // 更多字段...
          ];
        }
        // 其他类型节点的处理
        else if (key === 'jlbass-views') {
          // 加载视图
          newData = [
            { title: 'View1', key: 'View1', isLeaf: true },
            { title: 'View2', key: 'View2', isLeaf: true },
          ];
        }
        // 可以继续添加其他节点类型的处理...

        setTreeData((prevData) => updateTreeData(prevData, key, newData));
        resolve();
      }, 1000);
    });
  };
  const onSelect = (selectedKeys: React.Key[], info: any) => {
    console.log('selected', selectedKeys, info);
    console.log(selectedKeys.toString());
    setValue(selectedKeys.toString());
  };
  return (
    <>
      <Input.Search style={{ marginBottom: 8 }} placeholder="输入关键字进行过滤" />
      <Tree loadData={onLoadData} treeData={treeData} showLine showIcon onSelect={onSelect} />
    </>
  );
});

export default App;

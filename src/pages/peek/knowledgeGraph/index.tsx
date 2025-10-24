import React, { useRef, useEffect, useState } from 'react';
import * as echarts from 'echarts';
import { Input } from 'antd';

const graphData = {
  nodes: [
    { name: '区域名称', symbolSize: 50 },
    { name: '区县名称', symbolSize: 50 },
    { name: '网格名称', symbolSize: 50 },
    { name: '省份名称', symbolSize: 50 },
    { name: '新增用户数量', symbolSize: 30 },
    { name: '失效用户数量', symbolSize: 30 },
    { name: '营业总收入', symbolSize: 30 },
    { name: '营业成本', symbolSize: 30 },
    { name: '销售费用', symbolSize: 30 },
    { name: '管理费用', symbolSize: 30 },
    { name: '财务费用', symbolSize: 30 },
    { name: '税金及附加', symbolSize: 30 },
    { name: '其他收益', symbolSize: 30 },
    { name: '毛利率', symbolSize: 30 },
    { name: '息税前利润', symbolSize: 30 },
    { name: '息税折旧摊销前利润', symbolSize: 30 },
    { name: '净利率', symbolSize: 30 },
    { name: '在网用户数量', symbolSize: 30 },
    { name: '离网用户数量', symbolSize: 30 },
    { name: '手机客户到达数', symbolSize: 30 },
  ],
  links: [
    { source: '区域名称', target: '新增用户数量' },
    { source: '区域名称', target: '失效用户数量' },
    { source: '区域名称', target: '营业总收入' },
    { source: '区域名称', target: '营业成本' },
    { source: '区域名称', target: '销售费用' },
    { source: '区域名称', target: '管理费用' },
    { source: '区域名称', target: '财务费用' },
    { source: '区域名称', target: '税金及附加' },
    { source: '区域名称', target: '其他收益' },
    { source: '区域名称', target: '毛利率' },
    { source: '区域名称', target: '息税前利润' },
    { source: '区域名称', target: '息税折旧摊销前利润 ' },
    { source: '区域名称', target: '净利率 ' },
    { source: '区域名称', target: '在网用户数量' },
    { source: '区域名称', target: '离网用户数量' },
    { source: '区域名称', target: '手机客户到达数' },
    { source: '网格名称', target: '新增用户数量' },
    { source: '网格名称', target: '失效用户数量' },
    { source: '网格名称', target: '营业总收入' },
    { source: '网格名称', target: '营业成本' },
    { source: '网格名称', target: '销售费用' },
    { source: '网格名称', target: '管理费用' },
    { source: '网格名称', target: '财务费用' },
    { source: '网格名称', target: '税金及附加' },
    { source: '网格名称', target: '其他收益' },
    { source: '网格名称', target: '毛利率' },
    { source: '网格名称', target: '息税前利润' },
    { source: '网格名称', target: '息税折旧摊销前利润 ' },
    { source: '网格名称', target: '净利率 ' },
    { source: '网格名称', target: '在网用户数量' },
    { source: '网格名称', target: '离网用户数量' },
    { source: '网格名称', target: '手机客户到达数' },
    { source: '省份名称', target: '区域名称' },
    { source: '区域名称', target: '区县名称' },
    { source: '区县名称', target: '网格名称' }, // ... 根据图片补充其他关系
  ],
};

const option = {
  backgroundColor: '#ffffff', // 设置背景颜色为白色
  title: {
    text: '节点关系图',
  },
  tooltip: {},
  animationDuration: 1500,
  animationEasingUpdate: 'quinticInOut',
  series: [
    {
      name: '节点关系',
      type: 'graph',
      layout: 'force',
      data: graphData.nodes,
      links: graphData.links,
      roam: true,
      label: {
        show: true,
        position: 'right',
      },
      itemStyle: {
        color: (params) => {
          // 根据节点名称或其他条件设置不同颜色
          if (params.data.symbolSize > 40) {
            return '#007bff'; // 深蓝色（中心节点）
          } else {
            return '#87cefa'; // 浅蓝色（外围节点）
          }
        },
      },
      lineStyle: {
        color: '#d3d3d3', // 连接线颜色
      },
      force: {
        repulsion: 1000,
        edgeLength: [10, 50],
      },
    },
  ],
};

const GraphChart: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filteredNodes, setFilteredNodes] = useState(graphData.nodes);

  useEffect(() => {
    if (chartRef.current) {
      const myChart = echarts.init(chartRef.current);
      myChart.setOption(option);
    }
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = graphData.nodes.filter((node) => node.name.includes(searchTerm));
      setFilteredNodes(filtered);
    } else {
      setFilteredNodes(graphData.nodes);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (chartRef.current) {
      const myChart = echarts.init(chartRef.current);
      myChart.setOption({
        ...option,
        series: [
          {
            ...option.series[0],
            data: filteredNodes,
          },
        ],
      });
    }
  }, [filteredNodes]);

  return (
    <div>
      <Input
        placeholder="输入节点名称搜索"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div ref={chartRef} style={{ width: '100%', height: '700px' }}></div>
    </div>
  );
};

export default GraphChart;

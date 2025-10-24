// SmartQA.tsx
import React, { useState, useRef, useEffect } from 'react';
import { Spin, Typography, Input, Card, List, Avatar, Divider } from 'antd';
import { UserOutlined, RobotOutlined } from '@ant-design/icons';
import * as echarts from 'echarts';

const { Text, Paragraph } = Typography;
const { TextArea } = Input;

interface QAItem {
  question: string;
  answer: string;
  chartData?: ChartData;
}

interface ChatMessage {
  id: number;
  type: 'user' | 'ai';
  content: string;
  isHtml?: boolean;
  chartData?: ChartData;
}

interface ChartSeries {
  name: string;
  data: number[];
  color?: string;
  // 为不同图表类型添加特定属性
  type?: 'bar' | 'line' | 'pie';
}

interface ChartData {
  type: 'bar' | 'line' | 'pie'; // 图表类型
  title: string;
  xAxis?: string[]; // 饼图不需要xAxis
  series: ChartSeries[];
  // 饼图特定属性
  legend?: string[]; // 饼图的图例
}

const qaData: QAItem[] = [
  {
    question: '我想了解一下吉林市的4月份新用户发展量及当月的数据趋势图？',
    answer: `
      <div>
        <p><strong>吉林市4月份的新增用户发展量为<span style="color: blue; font-weight: bold;">696</span>户。</strong> 详情如下：</p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
          <thead>
            <tr style="background-color: #f0f8ff;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">日期</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">本期</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">上月</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">去年同期</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">20250430</td>
              <td style="border: 1px solid #ddd; padding: 8px;">696户</td>
              <td style="border: 1px solid #ddd; padding: 8px;">650户</td>
              <td style="border: 1px solid #ddd; padding: 8px;">490户</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
    chartData: {
      type: 'bar',
      title: '新增用户发展量',
      xAxis: [
        '20250401',
        '20250402',
        '20250403',
        '20250404',
        '20250405',
        '20250406',
        '20250407',
        '20250408',
        '20250409',
        '20250410',
        '20250411',
        '20250412',
        '20250413',
        '20250414',
        '20250415',
        '20250416',
        '20250417',
        '20250418',
        '20250419',
        '20250420',
        '20250421',
        '20250422',
        '20250423',
        '20250424',
        '20250425',
        '20250426',
        '20250427',
        '20250428',
        '20250429',
        '20250430',
      ],
      series: [
        {
          name: '新增用户数',
          data: [
            5, 10, 15, 30, 7, 99, 10, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 23, 24, 25, 26,
            27, 28, 29, 30, 31, 32, 33, 34,
          ],
          color: '#1890ff',
        },
      ],
    },
  },
  {
    question: '帮我解释一下新用户发展量指标什么意思？',
    answer: '新用户发展量指标，是指移动、固话、宽带等具有主体服务类型的通讯用户新开户数量总和。',
  },
  {
    question: '我想了解一下，长春地区3月份和4月份的5G手机终端销售情况？',
    answer: `
    <div>
      <p>长春，3月份5G终端销售<span style="color: blue; font-weight: bold;">600</span>部，4月份5G终端销售<span style="color: blue; font-weight: bold;">450</span>部，4月份较3月份增长<span style="color: red; font-weight: bold;">-150</span>部，增长率<span style="color: red; font-weight: bold;">-25%</span>。</p>
      <div style="margin-top: 15px;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #f0f8ff;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">月份</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">5G终端销售(部)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">三月</td>
              <td style="border: 1px solid #ddd; padding: 8px; color: blue; font-weight: bold;">600</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">四月</td>
              <td style="border: 1px solid #ddd; padding: 8px; color: blue; font-weight: bold;">450</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">增长量</td>
              <td style="border: 1px solid #ddd; padding: 8px; color: blue; font-weight: bold;">-150</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
    chartData: {
      type: 'pie',
      title: '5G终端销售(单位：部)',
      series: [
        {
          name: '5G终端销售',
          data: [
            { value: 600, name: '长春 3月', itemStyle: { color: '#1890ff' } }, // 蓝色
            { value: 450, name: '长春 4月', itemStyle: { color: '#ffa07a' } }, // 橙色
          ],
        },
      ],
      legend: ['长春 3月', '长春 4月'],
    },
  },
  {
    question: '我想了解一下，4月份长春和白山的5G手机终端销售情况',
    answer: `
    <div>
      <p>4月份，长春5G终端销售<span style="color: blue; font-weight: bold;">600</span>部，白山5G终端销售<span style="color: blue; font-weight: bold;">450</span>部，长春较白山增长<span style="color: blue; font-weight: bold;">150</span>部。</p>
      <div style="margin-top: 15px;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #f0f8ff;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">地区</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">5G终端销售(部)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">长春</td>
              <td style="border: 1px solid #ddd; padding: 8px; color: blue; font-weight: bold;">600</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">白山</td>
              <td style="border: 1px solid #ddd; padding: 8px; color: blue; font-weight: bold;">450</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">增长量</td>
              <td style="border: 1px solid #ddd; padding: 8px; color: blue; font-weight: bold;">150</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
    chartData: {
      type: 'pie',
      title: '5G终端销售(单位：部)',
      series: [
        {
          name: '5G终端销售',
          data: [
            { value: 600, name: '4月 长春', itemStyle: { color: '#ffa07a' } }, // 橙色
            { value: 450, name: '4月 白山', itemStyle: { color: '#1890ff' } }, // 蓝色
          ],
        },
      ],
      legend: ['4月 长春', '4月 白山'],
    },
  },
  {
    question: '2025年4月25日全省地市5G终端销售的指标值',
    answer: `
    <div>
      <p><strong>2025年4月25日全省地市5G终端销售的指标值</strong></p>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
        <thead>
          <tr style="background-color: #f0f8ff;">
            <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">前三名</th>
            <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">后三名</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">
              1 延边 <span style="color: blue">99部</span><br/>
              2 长春 <span style="color: blue">88部</span><br/>
              3 通化 <span style="color: blue">77部</span>
            </td>
            <td style="border: 1px solid #ddd; padding: 8px;">
              1 松原 <span style="color: blue">10部</span><br/>
              2 白山 <span style="color: blue">13部</span><br/>
              3 辽源 <span style="color: blue">17部</span>
            </td>
          </tr>
        </tbody>
      </table>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
        <thead>
          <tr style="background-color: #f0f8ff;">
            <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">地区</th>
            <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">5G 终端销售(部)</th>
            <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">名次</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">延边</td>
            <td style="border: 1px solid #ddd; padding: 8px;">99</td>
            <td style="border: 1px solid #ddd; padding: 8px;">1</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">长春</td>
            <td style="border: 1px solid #ddd; padding: 8px;">88</td>
            <td style="border: 1px solid #ddd; padding: 8px;">2</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">通化</td>
            <td style="border: 1px solid #ddd; padding: 8px;">77</td>
            <td style="border: 1px solid #ddd; padding: 8px;">3</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">吉林</td>
            <td style="border: 1px solid #ddd; padding: 8px;">66</td>
            <td style="border: 1px solid #ddd; padding: 8px;">4</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">四平</td>
            <td style="border: 1px solid #ddd; padding: 8px;">45</td>
            <td style="border: 1px solid #ddd; padding: 8px;">5</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">白城</td>
            <td style="border: 1px solid #ddd; padding: 8px;">30</td>
            <td style="border: 1px solid #ddd; padding: 8px;">6</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">辽源</td>
            <td style="border: 1px solid #ddd; padding: 8px;">17</td>
            <td style="border: 1px solid #ddd; padding: 8px;">7</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">白山</td>
            <td style="border: 1px solid #ddd; padding: 8px;">13</td>
            <td style="border: 1px solid #ddd; padding: 8px;">8</td>
          </tr>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">松原</td>
            <td style="border: 1px solid #ddd; padding: 8px;">10</td>
            <td style="border: 1px solid #ddd; padding: 8px;">9</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  },
  {
    question: '我想了解一下，4月25号长春的5G手机终端销售情况，在全省的排名情况？',
    answer:
      '2025年4月25号长春5G手机终端销售的指标值：<span style="color: blue; font-weight: bold;">88</span>部。全省排名：第二',
  },
  {
    question: '我想了解一下，4月吉林市的5G手机终端销售指标哪天最少及本月整体趋势情况',
    answer: `2025年4月吉林市5G终端销售的指标值<span style="color: blue; font-weight: bold;">2025年4月1日</span>最少，指标值<span style="color: blue; font-weight: bold;">8</span>部`,
    chartData: {
      type: 'bar',
      title: '5G终端销售(部)',
      xAxis: [
        '20250401',
        '20250402',
        '20250403',
        '20250404',
        '20250405',
        '20250406',
        '20250407',
        '20250408',
        '20250409',
        '20250410',
        '20250411',
        '20250412',
        '20250413',
        '20250414',
        '20250415',
        '20250416',
        '20250417',
        '20250418',
        '20250419',
        '20250420',
        '20250421',
        '20250422',
        '20250423',
        '20250424',
        '20250425',
        '20250426',
        '20250427',
        '20250428',
        '20250429',
        '20250430',
      ],
      series: [
        {
          name: '5G终端销售量',
          data: [
            8, 13, 18, 33, 10, 102, 13, 16, 17, 18, 19, 20, 21, 22, 21, 22, 23, 24, 25, 26, 27, 28,
            29, 30, 31, 32, 33, 34, 35, 36,
          ],
          color: '#1890ff',
        },
      ],
    },
  },
  {
    question: '我想了解一下，4月25号全省各地市的5G手机终端销售指标最多的是哪个地方？',
    answer: `
      <div>
        <p><strong>2025年4月25号全省地市5G终端销售指标值最大值<span style="color: blue; font-weight: bold;">99部</span>，是 <span style="color: blue; font-weight: bold;">延边</span>。</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
          <thead>
            <tr style="background-color: #f0f8ff;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">地区</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">5G终端销售(部)</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">名次</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">延边</td>
              <td style="border: 1px solid #ddd; padding: 8px;">99</td>
              <td style="border: 1px solid #ddd; padding: 8px;">1</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
  },
  {
    question: '我想了解一下，全省各地市在4月25号的5G手机终端销售指标最少的地方和排名情况？',
    answer: `
      <div>
        <p><strong>2025年4月25号全省地市5G终端销售指标值最小值<span style="color: blue; font-weight: bold;">10部</span>，是 <span style="color: blue; font-weight: bold;">松原</span>。</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
          <thead>
            <tr style="background-color: #f0f8ff;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">地区</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">5G终端销售(部)</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">名次</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">松原</td>
              <td style="border: 1px solid #ddd; padding: 8px;">10</td>
              <td style="border: 1px solid #ddd; padding: 8px;">9</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
  },

  // ... 其他已有问答 ...

  {
    question: '我想了解一下，4月长春的5G登录人数哪天最多？',
    answer: `
      <div>
        <p><strong>长春的5G登网指标在 <span style="color: blue; font-weight: bold;">2025年4月3日</span> 最大，指标值 <span style="color: blue; font-weight: bold;">50,456户</span>。</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
          <thead>
            <tr style="background-color: #f0f8ff;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">日期</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">5G登网 (户)</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">名次</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">2025年4月3日</td>
              <td style="border: 1px solid #ddd; padding: 8px;">50,456</td>
              <td style="border: 1px solid #ddd; padding: 8px;">1</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
  },
  {
    question: '我想了解一下，4月长春的5G登录人数哪天最少？',
    answer: `
      <div>
        <p><strong>长春的5G登网指标在 <span style="color: blue; font-weight: bold;">2025年4月18日</span> 最小，指标值 <span style="color: blue; font-weight: bold;">48,321户</span>。</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
          <thead>
            <tr style="background-color: #f0f8ff;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">日期</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">5G登网 (户)</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">名次</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">2025年4月18日</td>
              <td style="border: 1px solid #ddd; padding: 8px;">48,321</td>
              <td style="border: 1px solid #ddd; padding: 8px;">30</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
  },
  {
    question: '我想了解一下，4月25号全省各地市的5G手机终端销售指标及排名情况？',
    answer: `
      <div>
        <p><strong>2025年4月25日全省地市5G终端销售的指标值 <span style="color: blue; font-weight: bold;">延边</span> 最多，指标值 <span style="color: blue; font-weight: bold;">99部</span>。</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
        <thead>
          <tr style="background-color: #f0f8ff;">
            <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">前三名</th>
            <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">后三名</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">
              1 延边 <span style="color: blue">99部</span><br/>
              2 长春 <span style="color: blue">88部</span><br/>
              3 通化 <span style="color: blue">77部</span>
            </td>
            <td style="border: 1px solid #ddd; padding: 8px;">
              1 松原 <span style="color: blue">10部</span><br/>
              2 白山 <span style="color: blue">13部</span><br/>
              3 辽源 <span style="color: blue">17部</span>
            </td>
          </tr>
        </tbody>
      </table>
        <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
          <thead>
            <tr style="background-color: #f0f8ff;">
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">地区</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">5G终端销售(部)</th>
              <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">名次</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">延边</td>
              <td style="border: 1px solid #ddd; padding: 8px;">99</td>
              <td style="border: 1px solid #ddd; padding: 8px;">1</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">长春</td>
              <td style="border: 1px solid #ddd; padding: 8px;">88</td>
              <td style="border: 1px solid #ddd; padding: 8px;">2</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">通化</td>
              <td style="border: 1px solid #ddd; padding: 8px;">77</td>
              <td style="border: 1px solid #ddd; padding: 8px;">3</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">吉林</td>
              <td style="border: 1px solid #ddd; padding: 8px;">66</td>
              <td style="border: 1px solid #ddd; padding: 8px;">4</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">四平</td>
              <td style="border: 1px solid #ddd; padding: 8px;">45</td>
              <td style="border: 1px solid #ddd; padding: 8px;">5</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">白城</td>
              <td style="border: 1px solid #ddd; padding: 8px;">30</td>
              <td style="border: 1px solid #ddd; padding: 8px;">6</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">辽源</td>
              <td style="border: 1px solid #ddd; padding: 8px;">17</td>
              <td style="border: 1px solid #ddd; padding: 8px;">7</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">白山</td>
              <td style="border: 1px solid #ddd; padding: 8px;">13</td>
              <td style="border: 1px solid #ddd; padding: 8px;">8</td>
            </tr>
            <tr>
              <td style="border: 1px solid #ddd; padding: 8px;">松原</td>
              <td style="border: 1px solid #ddd; padding: 8px;">10</td>
              <td style="border: 1px solid #ddd; padding: 8px;">9</td>
            </tr>
          </tbody>
        </table>
      </div>
    `,
  },
  // ... 其他已有问答 ...
  // 其他 QAItem...
];
const renderChart = (ref: HTMLDivElement, chartData: ChartData) => {
  if (!ref) return;

  // 销毁已存在的图表实例
  const existingChart = echarts.getInstanceByDom(ref);
  if (existingChart) {
    existingChart.dispose();
  }

  // 初始化图表
  const chart = echarts.init(ref);

  // 根据图表类型设置基础配置
  let option: echarts.EChartsOption;

  switch (chartData.type) {
    case 'pie':
      option = {
        title: {
          text: chartData.title,
          textStyle: {
            fontSize: 14,
            fontWeight: 'normal',
          },
          left: 'center',
        },
        tooltip: {
          trigger: 'item',
        },
      };
      break;

    default: // bar 和 line 图表
      option = {
        title: {
          text: chartData.title,
          textStyle: {
            fontSize: 14,
            fontWeight: 'normal',
          },
          left: 'center',
        },
        tooltip: {
          trigger: 'axis',
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '15%', // 增加底部空间以容纳x轴标签
          containLabel: true,
        },
      };
      break;
  }

  // 根据不同图表类型设置具体配置
  switch (chartData.type) {
    case 'bar':
      option = {
        ...option,
        xAxis: {
          type: 'category',
          data: chartData.xAxis,
          axisLabel: {
            rotate: 45, // 旋转45度以更好地显示日期
            interval: 0, // 显示所有标签
            fontSize: 10,
          },
        },
        yAxis: {
          type: 'value',
        },
        series: chartData.series.map((serie) => ({
          name: serie.name,
          type: 'bar',
          data: serie.data,
          itemStyle: {
            color: serie.color || '#1890ff',
          },
        })),
      };
      break;

    case 'line':
      option = {
        ...option,
        xAxis: {
          type: 'category',
          data: chartData.xAxis,
          axisLabel: {
            rotate: 45, // 旋转45度以更好地显示日期
            interval: 0, // 显示所有标签
            fontSize: 10,
          },
        },
        yAxis: {
          type: 'value',
        },
        series: chartData.series.map((serie) => ({
          name: serie.name,
          type: 'line',
          data: serie.data,
          itemStyle: {
            color: serie.color || '#1890ff',
          },
          smooth: true,
        })),
      };
      break;

    case 'pie':
      option = {
        ...option,
        legend: {
          orient: 'vertical',
          left: 'left',
          data: chartData.legend,
        },
        series: chartData.series.map((serie) => ({
          name: serie.name,
          type: 'pie',
          radius: '50%',
          data: serie.data, // 直接使用数据项，包含 itemStyle 配置
        })),
      };
      break;
  }

  chart.setOption(option);

  // 响应窗口大小变化
  const resizeHandler = () => {
    chart.resize();
  };

  window.addEventListener('resize', resizeHandler);

  // 返回清理函数
  return () => {
    window.removeEventListener('resize', resizeHandler);
    chart.dispose();
  };
};
const SmartQA: React.FC = () => {
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const chartRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});
  const [userInput, setUserInput] = useState('');
  const [currentUserMessage, setCurrentUserMessage] = useState<ChatMessage | null>(null);
  const [currentAiMessage, setCurrentAiMessage] = useState<ChatMessage | null>(null);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [currentChartData, setCurrentChartData] = useState<ChartData | undefined>(undefined);
  const [isCurrentHtml, setIsCurrentHtml] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

    // 同时确保消息容器也滚动到底部
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [currentUserMessage, currentAiMessage, currentAnswer]);

  // 初始化和更新图表
  useEffect(() => {
    // 渲染所有图表
    Object.keys(chartRefs.current).forEach((key) => {
      const id = parseInt(key);
      const chartRef = chartRefs.current[id];

      if (chartRef) {
        const message = getCurrentMessages().find((msg) => msg.id === id);
        if (message && message.chartData) {
          renderChart(chartRef, message.chartData);
        }
      }
    });

    // 清理函数
    return () => {
      Object.keys(chartRefs.current).forEach((key) => {
        const id = parseInt(key);
        const chartRef = chartRefs.current[id];
        if (chartRef) {
          const chartInstance = echarts.getInstanceByDom(chartRef);
          if (chartInstance) {
            chartInstance.dispose();
          }
        }
      });
    };
  }, [currentAiMessage, currentUserMessage]);

  const findBestMatch = (input: string): QAItem | null => {
    // 精确匹配
    const exactMatch = qaData.find((qa) => qa.question === input.trim());
    if (exactMatch) return exactMatch;

    // 模糊匹配 - 查找包含关键词的问答
    const normalizedInput = input.trim().toLowerCase();
    for (const qa of qaData) {
      if (
        qa.question.toLowerCase().includes(normalizedInput) ||
        normalizedInput.includes(qa.question.toLowerCase())
      ) {
        return qa;
      }
    }

    return null;
  };

  const simulateAIResponse = (qa: QAItem) => {
    setIsAiThinking(true);

    // 模拟思考时间
    setTimeout(() => {
      setIsAiThinking(false);
      setCurrentAnswer('');
      setCurrentChartData(undefined);
      setIsCurrentHtml(false);

      // 检查答案是否包含 HTML 标签
      const isHtmlContent = /<[a-z][\s\S]*>/i.test(qa.answer);

      if (isHtmlContent) {
        // 对于 HTML 内容，我们需要分离文字和表格部分
        // 提取纯文字部分（第一个<p>标签内的内容）
        const textMatch = qa.answer.match(/<p[^>]*>(.*?)<\/p>/i);
        if (textMatch && textMatch[1]) {
          const textContent = textMatch[1];
          let i = 0;
          const intervalId = setInterval(() => {
            setCurrentAnswer((prev) => prev + textContent[i]);
            i++;

            if (i === textContent.length) {
              clearInterval(intervalId);
              // 文字显示完成后，设置完整答案（包括表格和图表）
              setTimeout(() => {
                setCurrentAiMessage({
                  id: Date.now(),
                  type: 'ai',
                  content: qa.answer,
                  isHtml: true,
                  chartData: qa.chartData,
                });
                setCurrentAnswer('');
                setCurrentChartData(qa.chartData);
                setIsCurrentHtml(true);
              }, 300); // 等待300ms后显示表格和图表
            }
          }, 30); // 打字速度
        } else {
          // 如果没有找到文字部分，直接显示完整内容
          setCurrentAiMessage({
            id: Date.now(),
            type: 'ai',
            content: qa.answer,
            isHtml: true,
            chartData: qa.chartData,
          });
          setCurrentChartData(qa.chartData);
          setIsCurrentHtml(true);
        }
      } else {
        // 对于纯文本内容，逐步显示
        let i = 0;
        const intervalId = setInterval(() => {
          setCurrentAnswer((prev) => prev + qa.answer[i]);
          i++;

          if (i === qa.answer.length) {
            clearInterval(intervalId);
            // 设置完整答案
            setCurrentAiMessage({
              id: Date.now(),
              type: 'ai',
              content: qa.answer,
              isHtml: false,
              chartData: qa.chartData,
            });
            setCurrentAnswer('');
            setCurrentChartData(qa.chartData);
            setIsCurrentHtml(false);
          }
        }, 30); // 打字速度
      }
    }, 1500); // 思考时间
  };
  const handleSend = () => {
    if (!userInput.trim()) return;

    // 清除之前的对话记录
    setCurrentUserMessage(null);
    setCurrentAiMessage(null);
    setCurrentAnswer('');
    setCurrentChartData(undefined);
    setIsCurrentHtml(false);

    // 设置当前用户消息
    const userMessage: ChatMessage = {
      id: Date.now(),
      type: 'user',
      content: userInput,
    };

    setCurrentUserMessage(userMessage);

    // 查找匹配的答案
    const matchedQA = findBestMatch(userInput);

    if (matchedQA) {
      simulateAIResponse(matchedQA);
    } else {
      // 没有匹配到答案时的默认回复 - 也使用逐字显示效果
      setIsAiThinking(true);
      setTimeout(() => {
        setIsAiThinking(false);
        let i = 0;
        const defaultAnswer = '抱歉，我无法找到相关问题的答案。请尝试其他问题。';
        const intervalId = setInterval(() => {
          setCurrentAnswer((prev) => prev + defaultAnswer[i]);
          i++;

          if (i === defaultAnswer.length) {
            clearInterval(intervalId);
            setCurrentAiMessage({
              id: Date.now(),
              type: 'ai',
              content: defaultAnswer,
              isHtml: false,
            });
            setCurrentAnswer('');
          }
        }, 50);
      }, 1000);
    }

    // 清空输入框
    setUserInput('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // 获取当前要显示的消息
  const getCurrentMessages = () => {
    const messages = [];
    if (currentUserMessage) {
      messages.push(currentUserMessage);
    }
    if (currentAiMessage) {
      messages.push(currentAiMessage);
    }
    return messages;
  };
  // 渲染消息内容（包括文本和图表）
  const renderMessageContent = (message: ChatMessage, isTyping: boolean = false) => {
    const content = isTyping ? currentAnswer : message.content;
    const chartData = isTyping ? currentChartData : message.chartData;
    const isHtml = isHtmlContent(content);

    return (
      <div
        style={{
          maxWidth: '90%',
          padding: '8px 12px',
          backgroundColor: message.type === 'user' ? '#e6f7ff' : '#f6ffed',
          borderRadius: '8px',
          marginTop: '4px',
          marginLeft: message.type === 'user' ? 'auto' : '0',
          marginRight: message.type === 'user' ? '0' : 'auto',
        }}
      >
        {/* 文本内容 */}
        {content &&
          (isHtml && !isTyping ? (
            <div
              dangerouslySetInnerHTML={{ __html: content }}
              style={{
                wordBreak: 'break-word',
                lineHeight: '1.5',
              }}
            />
          ) : (
            <Text>
              {content}
              {isTyping && <span style={{ animation: 'blink 1s infinite' }}>|</span>}
            </Text>
          ))}

        {/* 图表内容 - 仅在非打字状态下显示 */}
        {!isTyping && chartData && (
          <div style={{ marginTop: content ? '15px' : '0' }}>
            <div
              ref={(el) => {
                if (el) {
                  chartRefs.current[message.id] = el;
                  // 确保在 DOM 更新后渲染图表
                  setTimeout(() => {
                    if (el && chartData) {
                      renderChart(el, chartData);
                    }
                  }, 0);
                }
              }}
              style={{
                width: '100%',
                height: '300px',
                borderRadius: '5px',
              }}
            />
          </div>
        )}
      </div>
    );
  };
  // 检查内容是否为 HTML
  const isHtmlContent = (content: string = ''): boolean => {
    return /<[a-z][\s\S]*>/i.test(content);
  };

  return (
    <div
      style={{
        padding: '20px',
        maxWidth: '100%',
        margin: '0 auto',
        backgroundColor: '#f0f2f5',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        {/* 左侧提示区域 */}
        <div
          style={{
            flex: '0 0 auto', // 不随内容增长
            maxWidth: '300px',
            display: 'flex',
            flexDirection: 'column',
            maxHeight: 'calc(100vh - 200px)', // 设置最大高度
            overflowY: 'auto', // 内容超出时可滚动
          }}
        >
          <Card
            style={{
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '15px' }}>
              <div
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  backgroundColor: '#e6f7ff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 10px',
                  border: '1px solid #91d5ff',
                }}
              >
                <RobotOutlined style={{ fontSize: '35px', color: '#1890ff' }} />
              </div>
              <Typography.Title level={5} style={{ marginBottom: '8px' }}>
                HELLO！
              </Typography.Title>
            </div>

            <Paragraph style={{ fontSize: '13px', lineHeight: '1.5', margin: 0 }}>
              我是您的指标助手，您可以询问我关于指标的一切问题！
            </Paragraph>

            <Divider style={{ margin: '15px 0' }} />

            <div style={{ marginBottom: '12px' }}>
              <Text strong style={{ fontSize: '15px', color: '#1890ff' }}></Text>
            </div>

            <ul
              style={{
                listStyleType: 'none',
                paddingLeft: '8px',
                margin: 0,
                flex: 1,
                gap: '5px', // 减小项目间的间距
              }}
            >
              {qaData.map((item, index) => (
                <li
                  key={index}
                  style={{
                    marginBottom: '5px', // 减小项目底部间距
                    padding: '4px 8px', // 减小内边距
                    backgroundColor: '#f9f9f9',
                    borderRadius: '5px',
                    borderLeft: '2px solid #1890ff',
                    fontSize: '13px',
                  }}
                >
                  <Text>{item.question}</Text>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* 右侧问答区域 */}
        <div style={{ flex: 4 }}>
          <Card
            style={{
              // maxHeight: 'calc(100vh - 140px)',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              height: 'auto',
            }}
          >
            <div
              style={{
                padding: '15px',
                backgroundColor: '#fafafa',
                borderRadius: '6px',
                marginBottom: '15px',
              }}
            >
              <Typography.Title level={5} style={{ margin: 0, color: '#333' }}>
                指标助手
              </Typography.Title>
              <Text type="secondary" style={{ fontSize: '13px' }}>
                随时为您解答指标问题
              </Text>
            </div>
            <div
              style={{
                flex: 1,
                padding: '8px',
                backgroundColor: '#fff',
                borderRadius: '5px',
                marginBottom: '15px',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  flex: 1,
                  overflowY: 'auto',
                }}
                ref={messagesContainerRef}
              >
                <List
                  dataSource={getCurrentMessages()}
                  renderItem={(message) => (
                    <List.Item
                      style={{
                        border: 'none',
                        padding: '12px 0',
                        alignItems: message.type === 'user' ? 'flex-end' : 'flex-start',
                      }}
                    >
                      <List.Item.Meta
                        avatar={
                          <Avatar
                            icon={message.type === 'user' ? <UserOutlined /> : <RobotOutlined />}
                            style={{
                              backgroundColor: message.type === 'user' ? '#1890ff' : '#52c41a',
                              minWidth: '36px',
                              minHeight: '36px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          />
                        }
                        title={
                          <Text
                            strong
                            style={{
                              color: message.type === 'user' ? '#1890ff' : '#52c41a',
                              fontSize: '14px',
                            }}
                          >
                            {message.type === 'user' ? '' : 'AI助手'}
                          </Text>
                        }
                        description={
                          <div style={{ width: '100%' }}>
                            {/* 消息内容显示部分 - 支持 HTML 和图表在同一容器中 */}
                            {message.content && renderMessageContent(message)}

                            {/* 正在打字显示部分 */}
                            {currentAnswer &&
                              message.id === currentAiMessage?.id &&
                              renderMessageContent(message, true)}

                            {/* 单独的图片显示已移除，因为图表现在和文本放在同一个容器中 */}
                          </div>
                        }
                        style={{
                          alignItems: message.type === 'user' ? 'flex-end' : 'flex-start',
                          flexDirection: message.type === 'user' ? 'row-reverse' : 'row',
                        }}
                      />
                    </List.Item>
                  )}
                />

                {/* 显示AI正在思考 */}
                {isAiThinking && (
                  <List.Item
                    style={{ border: 'none', padding: '12px 0', alignItems: 'flex-start' }}
                  >
                    <List.Item.Meta
                      avatar={
                        <Avatar
                          icon={<RobotOutlined />}
                          style={{
                            backgroundColor: '#52c41a',
                            minWidth: '36px',
                            minHeight: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        />
                      }
                      title={
                        <Text strong style={{ color: '#52c41a', fontSize: '14px' }}>
                          AI助手
                        </Text>
                      }
                      description={
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            maxWidth: '90%',
                            padding: '8px 12px',
                            backgroundColor: '#f6ffed',
                            borderRadius: '8px',
                            marginTop: '4px',
                          }}
                        >
                          <Spin size="small" />
                          <span style={{ marginLeft: '8px' }}>思考中...</span>
                        </div>
                      }
                    />
                  </List.Item>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <TextArea
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onPressEnter={handleKeyPress}
                placeholder="请输入您的问题，例如：北京的5G发展用户数是多少？"
                autoSize={{ minRows: 2, maxRows: 4 }}
                style={{ flex: 1, borderRadius: '6px' }}
              />
              <div>
                <button
                  onClick={handleSend}
                  disabled={!userInput.trim()}
                  style={{
                    height: '100%',
                    padding: '0 20px',
                    backgroundColor: userInput.trim() ? '#1890ff' : '#ccc',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: userInput.trim() ? 'pointer' : 'not-allowed',
                    fontSize: '14px',
                    fontWeight: 'bold',
                  }}
                >
                  发送
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* 添加CSS动画 */}
      <style>
        {`
          @keyframes blink {
            0% { opacity: 1; }
            50% { opacity: 0; }
            100% { opacity: 1; }
          }
          
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            background-color: #f0f2f5;
            overflow: hidden;
          }
        `}
      </style>
    </div>
  );
};

export default SmartQA;

// DraggableConnectionPanel.tsx
import React, { useState, useRef, useEffect, forwardRef } from 'react';
import {
  message,
  Form,
  Input,
  Space,
  Button,
  Drawer,
  Select,
  Modal,
  Checkbox,
  Radio,
  Card,
  Cascader,
  Upload,
} from 'antd';
import {
  RtSearchBtn,
  RtPageForUi,
  RtSearchForm,
  RtResetBtn,
  RtConfirm,
  RtDictionarySelect,
} from '@/components/RtComponents';
import BaseTable from '@/components/BaseTable';
import j1 from '@/assets/tu/1.png';
import j2 from '@/assets/tu/2.png';
import j3 from '@/assets/tu/3.png';
import j4 from '@/assets/tu/4.png';
import j5 from '@/assets/tu/5.png';
import j6 from '@/assets/tu/6.png';
import j7 from '@/assets/tu/7.png';
import j8 from '@/assets/tu/8.png';
import j9 from '@/assets/tu/9.png';
import j10 from '@/assets/tu/10.png';
import j11 from '@/assets/tu/11.png';
import j12 from '@/assets/tu/12.png';
import j13 from '@/assets/tu/13.png';
import j14 from '@/assets/tu/14.png';
import '@wangeditor/editor/dist/css/style.css'; // 引入 css 必须
import { Editor, Toolbar } from '@wangeditor/editor-for-react';
import { IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor';
import { render } from 'react-dom';
import { set } from 'lodash';
interface DraggableItem {
  id: string;
  name: string;
  type: string;
}

interface PlacedItem extends DraggableItem {
  position: { x: number; y: number };
}

interface Connection {
  from: string;
  to: string;
}

const DraggableConnectionPanel: React.FC<{ submit: any; ref: any }> = forwardRef(
  ({ submit }, ref) => {
    const [form] = Form.useForm();
    const [form1] = Form.useForm();

    // 在 DraggableConnectionPanel 组件中添加新的状态来控制新 Modal 的显示
    const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);

    const showCustomModal = () => {
      setIsCustomModalOpen(true);
    };

    const handleCustomModalOk = () => {
      setIsCustomModalOpen(false);
    };

    const handleCustomModalCancel = () => {
      setIsCustomModalOpen(false);
    };
    const [isSqlModalOpen, setIsSqlModalOpen] = useState(false);

    const showSqlModal = () => {
      setIsSqlModalOpen(true);
    };

    const handleSqlOk = () => {
      setIsSqlModalOpen(false);
    };

    const handleSqlCancel = () => {
      setIsSqlModalOpen(false);
    };

    // 左侧可拖拽组件
    const [draggableItems] = useState<DraggableItem[]>([
      { id: 'component-1', name: '前置任务', type: j1 },
      { id: 'component-2', name: '衍生表', type: j2 },
      { id: 'component-10', name: '执行sql', type: j10 },
      { id: 'component-14', name: 'vertical导入', type: j14 },
      { id: 'component-17', name: 'Gbase', type: j7 },
      { id: 'component-16', name: 'Oracle', type: j6 },
      { id: 'component-15', name: 'MySql', type: j5 },
      { id: 'component-18', name: 'Postgre', type: j4 },
      { id: 'component-3', name: 'fileBack', type: j3 },
      { id: 'component-8', name: '本地命令', type: j8 },
      { id: 'component-9', name: '打印消息', type: j9 },
      { id: 'component-11', name: '表达到', type: j11 },
      { id: 'component-12', name: '终端命令', type: j12 },
      { id: 'component-13', name: '变量赋值', type: j13 },
      { id: 'component-7', name: '文件传输', type: j7 },
      { id: 'component-6', name: '文件移动', type: j6 },
      { id: 'component-5', name: '文件删除', type: j5 },
      { id: 'component-4', name: '文件回传', type: j4 },
      // 其他组件...
    ]);

    // 右侧已放置的组件
    const [placedItems, setPlacedItems] = useState<PlacedItem[]>([]);

    // 连接关系
    const [connections, setConnections] = useState<Connection[]>([]);

    // SVG引用用于绘制连线
    const svgRef = useRef<SVGSVGElement>(null);

    // 处理拖拽开始
    const handleDragStart = (e: React.DragEvent, item: DraggableItem) => {
      e.dataTransfer.setData('item', JSON.stringify(item));
    };

    // 处理放置
    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      const itemData = e.dataTransfer.getData('item');
      if (itemData) {
        const item: DraggableItem = JSON.parse(itemData);
        // 为新放置的组件生成唯一ID
        const newItem: PlacedItem = {
          ...item,
          id: `${item.id}-${Date.now()}`, // 确保唯一性
          position: {
            x: placedItems.length * 150 + 50, // 水平排列，每个组件间隔150px
            y: 200, // 固定在垂直位置200px
          },
        };
        setPlacedItems([...placedItems, newItem]);
      }
    };

    // 阻止默认拖拽行为
    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
    };

    // 当放置的组件发生变化时，自动生成连接线
    useEffect(() => {
      // 只有当有至少两个组件时才生成连接
      if (placedItems.length < 2) {
        setConnections([]);
        return;
      }

      // 生成相邻组件之间的连接
      const newConnections: Connection[] = [];
      for (let i = 0; i < placedItems.length - 1; i++) {
        newConnections.push({
          from: placedItems[i].id,
          to: placedItems[i + 1].id,
        });
      }

      setConnections(newConnections);
    }, [placedItems]);

    const handleComponentClick = (item: PlacedItem) => {
      if (item.name === '执行sql') {
        showSqlModal();
      }
      if (item.name === '前置任务') {
        showModal1();
      }
      console.log(item.name);

      if (item.name === '衍生表') {
        showModal2();
      }
    };

    // 最终推荐的实现方式
    const calculateConnectionPoints = () => {
      return connections
        .map((conn, index) => {
          const fromElement = placedItems.find((item) => item.id === conn.from);
          const toElement = placedItems.find((item) => item.id === conn.to);

          if (fromElement && toElement) {
            // 组件右侧中心点坐标
            const fromX = fromElement.position.x + 100; // 组件右侧边缘
            const fromY = fromElement.position.y + 50; // 组件高度的一半
            // 组件左侧中心点坐标
            const toX = toElement.position.x; // 组件左侧边缘
            const toY = toElement.position.y + 50; // 组件高度的一半

            // 计算中间点坐标
            const midX = (fromX + toX) / 2;
            const midY = (fromY + toY) / 2;

            return (
              <g key={index}>
                {/* 从起点到中点的线段 */}
                <line x1={fromX} y1={fromY} x2={midX} y2={midY} stroke="#1890ff" strokeWidth="2" />
                {/* 从中点到终点的线段，带箭头 */}
                <line
                  x1={midX}
                  y1={midY}
                  x2={toX}
                  y2={toY}
                  stroke="#1890ff"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
              </g>
            );
          }
          return null;
        })
        .filter(Boolean);
    };

    const [isModalOpen, setIsModalOpen] = useState(false);

    const showModal = () => {
      setIsModalOpen(true);
    };

    const handleOk = () => {
      setIsModalOpen(false);
    };

    const handleCancel = () => {
      setIsModalOpen(false);
    };

    const [isModalOpen1, setIsModal1Open] = useState(false);

    const showModal1 = () => {
      setIsModal1Open(true);
    };

    const [isModalOpen2, setIsModal2Open] = useState(false);

    const showModal2 = () => {
      setIsModal2Open(true);
    };

    const handleCancel2 = () => {
      setIsModal2Open(false);
    };
    const handleOk1 = () => {
      setIsModal1Open(false);
    };

    const handleCancel1 = () => {
      setIsModal1Open(false);
    };
    // editor 实例
    const [editor, setEditor] = useState<IDomEditor | null>(null);

    // 编辑器内容

    // 工具栏配置
    const toolbarConfig: Partial<IToolbarConfig> = {};

    const [html, setHtml] = useState(`<pre class="language-sql"><code>请输入sql</code></pre>`);

    // 修改 editorConfig
    const editorConfig: Partial<IEditorConfig> = {
      placeholder: '请输入内容...',
      MENU_CONF: {
        codeBlock: {
          languageList: [
            'sql',
            'javascript',
            'typescript',
            'html',
            'css',
            'python',
            'java',
            'json',
            'xml',
            'bash',
            'shell',
          ],
        },
      },
      // 启用代码语法高亮
      hoverbarKeys: {
        // 自定义 hoverbar 配置
      },
    };

    // 在组件内部添加样式
    const codeBlockStyles = `
  .w-e-text-container pre[class*="language-"] {
    position: relative;
    padding: 0;
    overflow: hidden;
    border-radius: 4px;
  }
  
  .w-e-text-container pre[class*="language-"] code {
    display: block;
    padding: 1em;
    overflow-x: auto;
  }
  
  /* 行号样式 */
  .w-e-text-container pre[data-line] {
    position: relative;
    padding-left: 3em;
  }
  
  .w-e-text-container pre[data-line]::before {
    content: attr(data-line);
    position: absolute;
    left: 0;
    top: 0;
    width: 3em;
    height: 100%;
    background: #f5f5f5;
    border-right: 1px solid #ddd;
    padding: 1em 0;
    text-align: center;
    color: #999;
    font-size: 14px;
    line-height: 1.5;
    box-sizing: border-box;
  }
  
  /* 代码块行号 */
  .w-e-text-container pre code {
    counter-reset: line;
  }
  
  .w-e-text-container pre code .line-number::before {
    counter-increment: line;
    content: counter(line);
    display: inline-block;
    width: 3em;
    margin-right: 1em;
    text-align: right;
    color: #999;
  }
`;

    // 在 Modal 中添加样式
    <Modal
      title="执行SQL"
      open={isSqlModalOpen}
      onOk={handleSqlOk}
      onCancel={handleSqlCancel}
      width={1000}
      afterOpenChange={(open) => {
        if (open) {
          // Modal 打开后添加样式
          const style = document.createElement('style');
          style.id = 'editor-code-styles';
          style.textContent = codeBlockStyles;
          document.head.appendChild(style);
        } else {
          // Modal 关闭后移除样式
          const style = document.getElementById('editor-code-styles');
          if (style) {
            style.remove();
          }
        }
      }}
    >
      <Toolbar
        editor={editor}
        defaultConfig={toolbarConfig}
        mode="default"
        style={{ borderBottom: '1px solid #ccc' }}
      />
      <Editor
        defaultConfig={editorConfig}
        value={html}
        onCreated={setEditor}
        onChange={(editor) => {
          setHtml(editor.getHtml());
        }}
        mode="default"
        style={{ height: '500px', overflowY: 'hidden' }}
      />
    </Modal>;
    // 添加 useEffect 来处理代码块行号
    useEffect(() => {
      // 组件销毁时，及时销毁 editor
      return () => {
        if (editor == null) return;
        editor.destroy();
        setEditor(null);
      };
    }, [editor]);

    // 添加一个函数来处理代码块的行号显示
    useEffect(() => {
      if (editor) {
        // 当编辑器内容发生变化时，添加行号样式
        const addLineNumbers = () => {
          const codeBlocks = document.querySelectorAll('.w-e-text-container pre code');
          codeBlocks.forEach((block) => {
            // 添加行号的逻辑可以通过 CSS 实现
            (block as HTMLElement).style.cssText += `
          counter-reset: line;
          counter-increment: line 0;
        `;
          });
        };

        // 监听编辑器内容变化
        const timer = setTimeout(addLineNumbers, 100);
        return () => clearTimeout(timer);
      }
    }, [html, editor]);
    const [data, setData] = useState([]);

    const dataSource = [
      {
        a: 'FIN_D_BP_TOTAL_REVENUE',
        b: '营业总收入数据模型表',
        e: 'D',
        i: '3:00:00',
      },
    ];
    const [val, setVal] = useState('');
    const columns = [
      {
        title: '任务名称',
        align: 'center',
        dataIndex: 'a',
      },
      {
        title: '描述',
        align: 'center',
        dataIndex: 'b',
      },
      {
        title: '周期',
        align: 'center',
        dataIndex: 'e',
      },
      {
        title: '执行时间',
        align: 'center',
        dataIndex: 'i',
      },
      {
        title: '选择',
        align: 'center',
        dataIndex: 'g',
        render: (text: any, record: any, index: any) => <Checkbox />,
      },
    ];
    return (
      <div style={{ display: 'flex', height: 700 }}>
        {/* 左侧组件库 */}
        <div
          style={{
            width: '240px',
            padding: '16px',
            borderRight: '1px solid #ddd',
            backgroundColor: '#f5f5f5',
            overflowY: 'auto', // 添加滚动条
            boxSizing: 'border-box',
          }}
        >
          <h3>控件</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            {draggableItems.map((item) => (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, item)}
                style={{
                  cursor: 'grab',
                  backgroundColor: '#fff',
                  padding: 0,
                  margin: 0,
                  width: 100,
                  height: 100,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    width: '100%',
                    height: 60,
                  }}
                >
                  <img src={item.type} style={{ width: '32px', height: '32px' }} />{' '}
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    height: 40,
                  }}
                >
                  <span>{item.name}</span>
                </div>
                {/* 图标 */}
              </div>
            ))}
          </div>
        </div>

        {/* 右侧操作面板 */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            backgroundColor: '#fafafa',
          }}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <div style={{ padding: '16px', background: 'url(grid.png)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button style={{ marginRight: '8px' }} type="primary">
                  测试
                </Button>
                <Button onClick={() => submit()} style={{ marginRight: '8px' }} type="primary">
                  保存
                </Button>
                <Button onClick={() => setIsCustomModalOpen(true)} type="primary">
                  查看血缘图
                </Button>
              </div>
            </div>
            {/* 已放置的组件 */}
            <div style={{ position: 'relative', minHeight: '400px' }}>
              {placedItems.map((item) => (
                <div
                  key={item.id}
                  id={item.id}
                  onClick={() => handleComponentClick(item)}
                  style={{
                    position: 'absolute',
                    left: item.position.x,
                    top: item.position.y,
                    width: '100px',
                    height: '100px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    backgroundColor: '#fff',
                    textAlign: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    zIndex: 10,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                  }}
                >
                  {/* 添加图标显示 */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'flex-end',
                      marginBottom: '8px',
                      height: 60,
                    }}
                  >
                    <img
                      src={item.type}
                      style={{ width: '32px', height: '32px' }}
                      alt={item.name}
                    />
                  </div>
                  <div>{item.name}</div>
                </div>
              ))}

              {/* 连线SVG */}
              <svg
                ref={svgRef}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              >
                <defs>
                  <marker
                    id="arrowhead"
                    markerWidth="10"
                    markerHeight="7"
                    refX="9"
                    refY="3.5"
                    orient="auto"
                  >
                    <polygon points="0 0, 10 3.5, 0 7" fill="#1890ff" />
                  </marker>
                </defs>
                {calculateConnectionPoints()}
              </svg>
            </div>
          </div>
        </div>
        <Modal title="数据加载" open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
          <Form
            name="basic"
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 20 }}
            initialValues={{ remember: true }}
            autoComplete="off"
            form={form}
          >
            <Form.Item label="名称" name="b" rules={[{ required: true, message: '必填项' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="数据源" name="x" rules={[{ required: true, message: '必填项' }]}>
              <Select
                style={{ width: '100%' }}
                options={[
                  {
                    value: '测试机01',
                    label: '测试机01',
                  },
                  {
                    value: '测试机02',
                    label: '测试机02',
                  },
                  {
                    value: '测试机03',
                    label: '测试机03',
                  },
                ]}
              />
            </Form.Item>

            <Form.Item label="模型" name="z" rules={[{ required: true, message: '必填项' }]}>
              <Select
                style={{ width: '100%' }}
                options={[
                  {
                    value: '营业总收入数据模型',
                    label: '营业总收入数据模型',
                  },
                  {
                    value: '销售费用接口模型',
                    label: '销售费用接口模型',
                  },

                  {
                    value: '税金及附加模型',
                    label: '税金及附加模型',
                  },
                  {
                    value: '长期伙伴订单模型',
                    label: '长期伙伴订单模型',
                  },
                  {
                    value: '租借押金数据模型',
                    label: '租借押金数据模型',
                  },
                ]}
              />
            </Form.Item>

            <Form.Item label="周期" name="e" rules={[{ required: true, message: '必填项' }]}>
              <Select
                style={{ width: '100%' }}
                options={[
                  {
                    value: 'D',
                    label: 'D-日接口',
                  },
                  {
                    value: 'M',
                    label: 'M-月接口',
                  },

                  {
                    value: 'H',
                    label: 'H-小时接口',
                  },
                ]}
              />
            </Form.Item>
            <Form.Item label="账期" name="l" rules={[{ required: true, message: '必填项' }]}>
              <Input />
            </Form.Item>
            <Form.Item label="文件路径" name="o" rules={[{ required: true, message: '必填项' }]}>
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item label="分隔符" name="b" rules={[{ required: true, message: '必填项' }]}>
              <Input />
            </Form.Item>
          </Form>
        </Modal>
        <Modal
          title="前置任务"
          width={800}
          open={isModalOpen1}
          onOk={handleOk1}
          onCancel={handleCancel1}
        >
          <RtSearchForm
            form={form}
            span={12}
            buttonSpan={4}
            formItems={[
              <Form.Item label="名称" name="name" key={'name'}>
                <Input
                  onChange={(e) => {
                    setVal(e.target.value);
                  }}
                  placeholder="请输入"
                />
              </Form.Item>,
            ]}
            buttonItem={
              <Form.Item wrapperCol={{ span: 24, offset: 4 }}>
                <RtSearchBtn
                  onClick={() => {
                    if (val === 'FIN_D_BP_TOTAL_REVENUE') {
                      setData(dataSource);
                    }
                  }}
                />
              </Form.Item>
            }
          />
          <BaseTable columns={columns} rowKey={(record: any) => record.id} dataSource={data} />
        </Modal>

        <Modal
          okText="确定"
          title="衍生表"
          open={isModalOpen2}
          onOk={handleCancel2}
          onCancel={handleCancel2}
          width={600}
        >
          <Form
            name="basic"
            labelCol={{ span: 4 }}
            wrapperCol={{ span: 20 }}
            initialValues={{ remember: true }}
            autoComplete="off"
            form={form1}
          >
            <Form.Item label="模型选择" name="v1" rules={[{ required: true, message: '必填项' }]}>
              <Select
                style={{ width: '100%' }}
                options={[
                  {
                    value: 'FIN_D_BP_REVENUE_KPI',
                    label: '营业收入指标模型',
                  },
                  {
                    value: 'FIN_D_BP_TOTAL_REVENUE',
                    label: '营业总收入数据模型',
                  },
                  {
                    value: 'FIN_D_BP_SALES_EXPENSES',
                    label: '销售费用接口模型',
                  },

                  {
                    value: 'FIN_M_BP_TAXES_SURCHARGES',
                    label: '税金及附加 模型',
                  },
                  {
                    value: 'FIN_M_COE_PARTERAUTHEMSG',
                    label: '长期伙伴订单模型',
                  },
                  {
                    value: 'FIN_D_SSC_CSSBUSIDATA_INFO',
                    label: '租借押金数据模型',
                  },
                ]}
              />
            </Form.Item>

            <Form.Item label="衍生表名" name="v2" rules={[{ required: true, message: '必填项' }]}>
              <Input />
            </Form.Item>

            <Form.Item label="衍生表描述" name="v3" rules={[{ required: true, message: '必填项' }]}>
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item label="周期" name="v5" rules={[{ required: true, message: '必填项' }]}>
              <Select
                style={{ width: '100%' }}
                options={[
                  {
                    value: '日',
                    label: '日',
                  },
                  {
                    value: '月',
                    label: '月',
                  },
                  {
                    value: '年',
                    label: '年',
                  },
                ]}
              />
            </Form.Item>
          </Form>
        </Modal>
        <Modal
          title="执行SQL"
          open={isSqlModalOpen}
          onOk={handleSqlOk}
          onCancel={handleSqlCancel}
          width={1000}
          afterOpenChange={(open) => {
            if (open) {
              // Modal 打开后添加样式
              const style = document.createElement('style');
              style.id = 'editor-code-styles';
              style.textContent = codeBlockStyles;
              document.head.appendChild(style);
            } else {
              // Modal 关闭后移除样式
              const style = document.getElementById('editor-code-styles');
              if (style) {
                style.remove();
              }
            }
          }}
        >
          <Toolbar
            editor={editor}
            defaultConfig={toolbarConfig}
            mode="default"
            style={{ borderBottom: '1px solid #ccc' }}
          />
          <Editor
            defaultConfig={editorConfig}
            value={html}
            onCreated={setEditor}
            onChange={(editor) => {
              setHtml(editor.getHtml());
            }}
            mode="default"
            style={{ height: '500px', overflowY: 'hidden' }}
          />
        </Modal>

        <Modal
          title="血缘"
          open={isCustomModalOpen}
          onOk={handleCustomModalOk}
          onCancel={handleCustomModalCancel}
          width={800} // 设置 Modal 的宽度
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '300px',
            }}
          >
            {/* 第一个蓝色矩形框 */}
            <div
              style={{
                backgroundColor: '#4a86e8',
                color: 'white',
                width: '200px',
                height: '50px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative', // 确保定位正确
              }}
            >
              <div>FIN_D_BP_TOTAL_REVENUE</div>
              <div>营业总收入数据模型</div>
            </div>

            {/* 使用 SVG 绘制连线 */}
            <svg
              width="160"
              height="50"
              style={{ position: 'relative', top: '1px' }} // 调整垂直位置
            >
              <defs>
                {/* 定义箭头标记 */}
                <marker
                  id="arrow"
                  markerWidth="10"
                  markerHeight="10"
                  refX="5"
                  refY="5"
                  orient="auto"
                >
                  <path d="M0,0 L10,5 L0,10 z" fill="#4a86e8" />
                </marker>
              </defs>
              <line
                x1="0"
                y1="25" // 线条起点（x, y）
                x2="150" // 线条终点（x）
                y2="25" // 线条终点（y）
                stroke="#4a86e8"
                strokeWidth="2"
                markerEnd="url(#arrow)" // 应用箭头标记
              />
            </svg>

            {/* 第二个蓝色矩形框 */}
            <div
              style={{
                backgroundColor: '#4a86e8',
                color: 'white',
                width: '200px',
                height: '50px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative', // 确保定位正确
              }}
            >
              <div>FIN_D_BP_REVENUE_KPI</div>
              <div>营业收入指标模型表</div>
            </div>
          </div>
        </Modal>
      </div>
    );
  },
);

export default DraggableConnectionPanel;

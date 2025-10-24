import {memo, useEffect, useState} from 'react';
import GridLayout, {ItemCallback, Layout} from "react-grid-layout";
import DynamicEngine from './DynamicEngine';
import {_gaw} from '../utils/tool';
import styles from './viewRender.less';
import RtEditorViewer from "@/components/RtEditor/view";
import {useResizeObserver} from 'react-use-observer'

// const ReactGridLayout = WidthProvider(GridLayout);

interface PointDataItem {
  id: string;
  item: Record<string, any>;
  point: Record<string, any>;
  zIndex: number;
  visible: 'hidden' | '' | 'visible'
}

interface ViewProps {
  pointData: Array<PointDataItem>;
  pageData?: any;
  width?: number;
  isEdit?: boolean;
  scale?: number;
  dragStop?: ItemCallback;
  onDragStart?: ItemCallback;
  onResizeStop?: ItemCallback;
  onLayoutChange?: (layout: Layout[]) => void;
}

function getDiffArr(arr: Array<PointDataItem>) {
  const gridData: any = [];
  const fixTop: any = [];
  const navData: any = [];
  const fixData: any = [];
  arr.forEach(v => {
    if (v.item.type === 'Header' && v.item.config.fixTop) {
      fixTop.push(v);
    } else if (v.item.type === 'Nav') {
      navData.push(v);
    } else if (v.item.type === 'Fix') {
      fixData.push(v);
    } else {
      gridData.push(v);
    }
  })
  return {
    gridData,
    fixTop,
    navData,
    fixData
  }
}

const ViewRender = memo((props: ViewProps) => {
  const {
    pointData,
    pageData = {},
    width,
    isEdit,
    dragStop,
    onDragStart,
    onResizeStop,
    onLayoutChange,
    scale
  } = props;

  const [contents, setContents] = useState('<link rel="stylesheet" href="/test.css"><section style="margin-bottom:72.0px;margin-top:72.0px;margin-left:90.0px;margin-right:90.0px;"><p><br/></p><p><br/></p><p><br/></p><p style="text-indent:21.0px;text-align:center;white-space:pre-wrap;"><span style="font-size:26.0px;font-weight:bold;white-space:pre-wrap;">行业支撑</span><span style="font-size:26.0px;font-weight:bold;white-space:pre-wrap;">前端</span><span style="font-size:26.0px;font-weight:bold;white-space:pre-wrap;">框架</span></p><p style="text-align:center;white-space:pre-wrap;"><span style="font-size:18.0px;white-space:pre-wrap;">开发指南</span><span style="font-size:18.0px;white-space:pre-wrap;">手册</span></p><p style="text-align:center;white-space:pre-wrap;"><span style="white-space:pre-wrap;">版本</span> v1.0.0</p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p><br/></p><p class="a X1" style="white-space:pre-wrap;"><span class="a X1" style="white-space:pre-wrap;">1. </span><span id="_Toc530755487"/><span class="a X1" style="white-space:pre-wrap;">引言</span></p><p class="a X2" style="white-space:pre-wrap;"><span class="a X2" style="white-space:pre-wrap;">1.%2. </span><span id="_Toc530755488"/><span class="a X2" style="white-space:pre-wrap;">先决条件</span></p><p class="a X3" style="white-space:pre-wrap;"><span class="a X3" style="white-space:pre-wrap;">1.%2.%3. </span><span id="_Toc530755489"/><span class="a X3" style="white-space:pre-wrap;">环境前提</span></p><table class="a1 a3" style="width:50.0%;border-collapse:collapse;"><tr class="a1 a3"><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p style="text-align:center;white-space:pre-wrap;"><span id="OLE_LINK1"/><span id="OLE_LINK2"/><span style="white-space:pre-wrap;">名称</span></p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p style="text-align:center;white-space:pre-wrap;"><span style="white-space:pre-wrap;">版本</span></p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p style="text-align:center;white-space:pre-wrap;"><span style="white-space:pre-wrap;">描述</span></p></td></tr><tr class="a1 a3"><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p>Node js</p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p>10.12.0</p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p/></td></tr><tr class="a1 a3"><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p><span style="white-space:pre-wrap;">n</span>pm</p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p>6.4.1</p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p/></td></tr><tr class="a1 a3"><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p><br/></p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p><br/></p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p><br/></p></td></tr><tr class="a1 a3"><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p><br/></p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p><br/></p></td><td class="a1 a3" style="width:16.67%;border-top:0.5px solid #000000;border-bottom:0.5px solid #000000;border-left:0.5px solid #000000;border-right:0.5px solid #000000;"><p><br/></p></td></tr></table><p class="a X1" style="white-space:pre-wrap;"><span class="a X1" style="white-space:pre-wrap;">2. </span><span class="a X1" style="white-space:pre-wrap;">开发说明</span></p><p class="a X2" style="white-space:pre-wrap;"><span class="a X2" style="white-space:pre-wrap;">2.%2. </span><span class="a X2" style="white-space:pre-wrap;">创建工程</span></p><p>新创建<span style="white-space:pre-wrap;">n</span>pm工程<span style="white-space:pre-wrap;">，更推荐参考示例工程</span><a href="https://code.bonc.com.cn/ISTC01/bonc-industry-fronted.git"><span style="white-space:pre-wrap;">https://code.bonc.com.cn/ISTC01/bonc-industry-fronted.git</span> </a></p><p>规范性定义请详读bonc-industry-fronted工程下的<span style="white-space:pre-wrap;">r</span>eadme.md</p><p class="a X2" style="white-space:pre-wrap;"><span class="a X2" style="white-space:pre-wrap;">3.%2. </span><span class="a X2">增加依赖</span></p><p>请直接参照bonc-industry-fronted工程下的Package.json文件，最好直接拷贝到新建工程下，直接<span style="white-space:pre-wrap;">n</span>pm install即可。</p><p><span style="white-space:pre-wrap;">注意：</span><span style="white-space:pre-wrap;">.</span><span style="white-space:pre-wrap;">npmrc</span><span style="white-space:pre-wrap;"> </span><span style="white-space:pre-wrap;">文件参考如下</span></p><p><span style="white-space:pre-wrap;">1</span><span style="white-space:pre-wrap;">、目前公司仓库可能有问题，</span> Package.json <span style="white-space:pre-wrap;">中的</span><span style="font-family:\'宋体\';white-space:pre-wrap;">bonc</span><span style="font-family:\'宋体\';white-space:pre-wrap;">-component-pool-fronted</span><span style="font-family:\'宋体\';white-space:pre-wrap;">是公司仓库的依赖，所以先把这个依赖</span><span style="font-family:\'宋体\';white-space:pre-wrap;">删</span><span style="font-family:\'宋体\';white-space:pre-wrap;">了再下载依赖，</span><span style="white-space:pre-wrap;">把</span><span style="white-space:pre-wrap;">registry </span><span style="white-space:pre-wrap;">设置为</span><a href="https://registry.npm.taobao.org"><span style="white-space:pre-wrap;">https://registry.npm.taobao.org</span> </a></p><p style="text-align:left;background-color:#ffffff;white-space:pre-wrap;"><span style="white-space:pre-wrap;">2</span><span style="white-space:pre-wrap;">、</span><span style="font-family:\'宋体\';white-space:pre-wrap;">bonc</span><span style="font-family:\'宋体\';white-space:pre-wrap;">-component-pool-fronted</span><span style="font-family:\'宋体\';white-space:pre-wrap;">则</span><span style="font-family:\'宋体\';white-space:pre-wrap;">本地拷贝</span><span style="font-family:\'宋体\';white-space:pre-wrap;">到</span><img src="https://www.baidu.com/img/flexible/logo/pc/result.png" style="width:125.25px;height:20.25px;"/><span id="_GoBack"/></p><p style="white-space:pre-wrap;"><br/></p><p><img src="https://www.baidu.com/img/flexible/logo/pc/result.png" style="width:379.5px;height:128.25px;"/></p><p class="a X2" style="white-space:pre-wrap;"><span class="a X2" style="white-space:pre-wrap;">4.%2. </span><span class="a X2">配置文件</span></p><p class="a a5" style="white-space:pre-wrap;"><span class="a a5" style="white-space:pre-wrap;">1. </span><span class="a a5">修改</span><span class="a a5">端口</span><span class="a a5"> .</span><span class="a a5" style="white-space:pre-wrap;">/</span><span class="a a5">config</span><span class="a a5">/index.js</span></p><p style="margin-left:21.0px;white-space:pre-wrap;"><img src="https://www.baidu.com/img/flexible/logo/pc/result.png" style="width:395.01135px;height:265.35007px;"/></p><p class="a a5" style="white-space:pre-wrap;"><span class="a a5" style="white-space:pre-wrap;">2. </span><span class="a a5">修改服务地址配置</span><span class="a a5" style="white-space:pre-wrap;"> .</span><span class="a a5">/</span><span class="a a5">src</span><span class="a a5">/</span><span class="a a5">config</span><span class="a a5">/index.js</span></p><p style="margin-left:21.0px;white-space:pre-wrap;"><img src="https://www.baidu.com/img/flexible/logo/pc/result.png" style="width:394.89984px;height:217.5652px;"/></p><p class="a a5" style="white-space:pre-wrap;"><span class="a a5" style="white-space:pre-wrap;">3. </span><span class="a a5">修改</span><span class="a a5" style="white-space:pre-wrap;">示例</span><span class="a a5" style="white-space:pre-wrap;">M</span><span class="a a5">ock</span><span class="a a5">拦截器配置</span><span class="a a5" style="white-space:pre-wrap;"> .</span><span class="a a5">/</span><span class="a a5">src</span><span class="a a5">/</span><span class="a a5">config</span><span class="a a5">/index.js</span></p><p style="margin-left:21.0px;white-space:pre-wrap;"><img src="https://www.baidu.com/img/flexible/logo/pc/result.png" style="width:395.93124px;height:176.15874px;"/></p><p style="margin-left:21.0px;white-space:pre-wrap;"><br/></p><p class="a X1" style="white-space:pre-wrap;"><span class="a X1" style="white-space:pre-wrap;">3. </span><span class="a X1" style="white-space:pre-wrap;">脚本</span><span class="a X1">命令</span></p><p class="a a5" style="white-space:pre-wrap;"><span class="a a5" style="white-space:pre-wrap;">1. </span><span class="a a5">启动服务</span></p><p style="margin-left:21.0px;white-space:pre-wrap;">npm run dev</p><p class="a a5" style="white-space:pre-wrap;"><span class="a a5" style="white-space:pre-wrap;">2. </span><span class="a a5">打包构建</span></p><p class="a a5" style="margin-left:21.0px;text-indent:0.0px;white-space:pre-wrap;"><span class="a a5">npm</span><span class="a a5"> run build</span></p><p class="a a5" style="white-space:pre-wrap;"><span class="a a5" style="white-space:pre-wrap;">3. </span><span class="a a5" style="white-space:pre-wrap;">打包</span><span class="a a5" style="white-space:pre-wrap;">j</span><span class="a a5">ar</span><span class="a a5">形式</span></p><p class="a a5" style="margin-left:21.0px;text-indent:0.0px;white-space:pre-wrap;"><span class="a a5">npm</span><span class="a a5"> run </span><span class="a a5">install</span></p><p class="a a5" style="white-space:pre-wrap;"><span class="a a5" style="white-space:pre-wrap;">4. </span><span class="a a5">发布</span><span class="a a5" style="white-space:pre-wrap;">j</span><span class="a a5">ar</span><span class="a a5">到</span><span class="a a5" style="white-space:pre-wrap;">m</span><span class="a a5">aven</span><span class="a a5">私服库</span></p><p class="a a5" style="margin-left:21.0px;text-indent:0.0px;white-space:pre-wrap;"><span class="a a5">npm</span><span class="a a5"> run deploy</span></p><p class="a a5" style="margin-left:21.0px;text-indent:0.0px;white-space:pre-wrap;"/>\n');
  const [height, setHeight] = useState(1000)
  const g = getDiffArr(pointData);

  const [ref, resizeObserverEntry] = useResizeObserver();
  const [boxWidth, setBoxWidth] = useState(resizeObserverEntry.contentRect?.width || 0);
  const [boxHeight, setBoxHeight] = useState(resizeObserverEntry.contentRect?.height || 0);
  useEffect(() => {
    const {width = 0, height = 0} = resizeObserverEntry.contentRect || {};
    if (width !== boxWidth) {
      setBoxWidth(width);
    }
    if (height !== boxHeight) {
      setBoxHeight(height);
    }
  });
  useEffect(() => {
    setHeight(boxHeight)
  }, [boxWidth, boxHeight]);

  return <>
    <GridLayout cols={96} rowHeight={_gaw(2)} width={width} onResizeStop={onResizeStop}
                allowOverlap={pageData.allowOverlap == 'grid' ? false : true}
                useCSSTransforms={true} margin={[0, 0]} onDragStop={dragStop} onDragStart={onDragStart}
                onLayoutChange={onLayoutChange} resizeHandles={['s', 'e', 'se']} transformScale={scale || 1}
      // verticalCompact={false}  根据业务场景有选择的开启
                style={{
                  height: height,
                  minHeight: isEdit ? 'auto' : '100vh',
                  boxSizing: 'content-box',
                  marginTop: g.fixTop.length ? g.fixTop[0].item.config.height : 0,
                  paddingBottom: g.navData.length ? '80px' : '0px',
                  backgroundColor: pageData && pageData.bgColor,
                  backgroundImage: pageData && pageData.bgImage && pageData.bgImage[0] ? `url(${pageData.bgImage[0].url})` : 'initial',
                  backgroundSize: pageData.bgSize ? pageData.bgSize : '100%',
                  backgroundRepeat: pageData.bgRepeat ? pageData.bgRepeat : 'no-repeat'
                }}>
      {g.gridData.map((value: PointDataItem) => (
        <div key={value.id} data-grid={value.point} className={onDragStart && styles.dragItem} tabIndex={1000}
             style={{zIndex: value.zIndex, visibility: value.visible === 'hidden' ? 'hidden' : 'visible'}}>
          <DynamicEngine {...(value.item as any)} id={value.id}/>
        </div>
      ))}
      <div>d</div>
    </GridLayout>
    <div ref={ref} style={{position: 'absolute', zIndex: -1, top: 0}}>
      <RtEditorViewer id="ueditorview" value={contents} callback={(content) => {
        setContents(content)
      }} width="595.3px" style="min-height:700px;"></RtEditorViewer>
    </div>

    {/* 是否渲染固定头部 */}
    {/*{!!g.fixTop.length &&
    <GridLayout cols={96} rowHeight={_gaw(2)} width={width} margin={[0, 0]} resizeHandles={['s', 'e', 'se']}
                transformScale={scale || 1} onDragStop={dragStop} onDragStart={onDragStart} onResizeStop={onResizeStop}
                style={{position: 'absolute', top: 0}}>
      {g.fixTop.map((value: PointDataItem) => (
        <div key={value.id} data-grid={value.point} className={onDragStart && styles.dragItem} tabIndex={1000}
             style={{zIndex: value.zIndex, visibility: value.visible === 'hidden' ? 'hidden' : 'visible'}}>
          <DynamicEngine {...(value.item as any)} id={value.id}/>
        </div>
      ))}
    </GridLayout>}*/}

    {/*{!!g.navData.length &&
    <GridLayout cols={96} rowHeight={_gaw(2)} width={width} margin={[0, 0]} transformScale={scale || 1}
                onDragStop={dragStop} onDragStart={onDragStart} onResizeStop={onResizeStop}
                resizeHandles={['s', 'e', 'se']} style={{position: 'absolute', bottom: 0}}>
      {g.navData.map((value: PointDataItem) => (
        <div key={value.id} data-grid={value.point} className={onDragStart && styles.dragItem} tabIndex={1000}
             style={{zIndex: value.zIndex, visibility: value.visible === 'hidden' ? 'hidden' : 'visible'}}>
          <DynamicEngine {...(value.item as any)} id={value.id}/>
        </div>
      ))}
    </GridLayout>}*/}

    {/*{!!g.fixData.length &&
    <GridLayout cols={96} rowHeight={_gaw(2)} margin={[0, 0]} transformScale={scale || 1} onDragStop={dragStop}
                onDragStart={onDragStart} onResizeStop={onResizeStop} width={width} resizeHandles={['s', 'e', 'se']}
                style={{position: 'absolute', bottom: g.fixData[0].item.config.bottom}}>
      {g.fixData.map((value: PointDataItem) => (
        <div key={value.id} data-grid={value.point} className={onDragStart && styles.dragItem} tabIndex={1000}
             style={{zIndex: value.zIndex, visibility: value.visible === 'hidden' ? 'hidden' : 'visible'}}>
          <DynamicEngine {...(value.item as any)} id={value.id}/>
        </div>
      ))}
    </GridLayout>}*/}

  </>
});

export default ViewRender;

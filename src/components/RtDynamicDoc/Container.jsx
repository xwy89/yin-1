import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from 'react';
import {
  Result,
  Tabs,
  Button,
  Tag,
  Col, Row,
} from 'antd';
import {
  PieChartOutlined,
  PlayCircleOutlined,
  HighlightOutlined,
  DoubleLeftOutlined,
  DoubleRightOutlined,
  ShopOutlined,
  UserOutlined,
  UsbOutlined,
} from '@ant-design/icons';
import HeaderComponent from './components/Header';
import AvatorGroup from './components/AvatorGroup';
import SourceBox from './SourceBox';
import TargetBox from './TargetBox';
import Calibration from './components/Calibration';
import FormEditor from './components/FormRender';
import CanvasControl from './components/CanvasControl';
import template, {cpNameSchema} from './components/BasicShop/template';
import schema from './components/BasicShop/schema';
import {ActionCreators} from 'redux-undo';
import {history, useIntl, connect} from 'umi';
import {throttle, uuid, IsPC,} from './utils/tool';
import styles from './index.less';

const {TabPane} = Tabs;
const isPc = IsPC();

const Container = props => {
  const [scaleNum, setScale] = useState(1);
  const [rightColla, setRightColla] = useState(true);
  const [dragState, setDragState] = useState({x: 0, y: 0});
  const [diffmove, setDiffMove] = useState({
    start: {x: 0, y: 0},
    move: false,
  });
  const [collapsed, setCollapsed] = useState(isPc ? false : true);
  const intl = useIntl();

  const containerRef = useRef(null);

  const _template = useMemo(() => {
    const cache = JSON.parse(localStorage.getItem('door_tpls') || '0');
    if (cache) {
      // 计算组件更新之后, 更新本地组件缓存
      const result = {...template};
      Object.keys(result).forEach(k => {
        result[k] = result[k].map(v => {
          const cacheItem = cache[k].filter(c => c.type === v.type)[0];
          return cacheItem ? {...cacheItem, ...v} : v;
        });
      });
      return result;
    } else {
      return template;
    }
  }, []);

  const {pstate, dispatch} = props;

  const pointData = pstate ? pstate.pointData : {};
  const curPoint = pstate ? pstate.curPoint : {};
  const pageConfig = pstate ? pstate.pageConfig : {};
  const sourcedata = pstate ? pstate.sourcedata : [];
  // 指定画布的id
  let canvasId = 'js_canvas';

  const backSize = () => {
    setScale(1);
    setDragState({x: 0, y: 0});
  };

  const CpIcon = {
    base: <HighlightOutlined/>,
    media: <PlayCircleOutlined/>,
    visible: <PieChartOutlined/>,
    shop: <ShopOutlined/>,
    func: <UsbOutlined/>,
    my: <UserOutlined/>,
  };

  const generateHeader = (type, text) => {
    return (
      <div className={styles.iconWrap}>
        {CpIcon[type]}
        <div style={{display: 'block'}}>{text}</div>
      </div>
    );
  };

  const handleSlider = useMemo(() => {
    return type => {
      if (type) {
        setScale(prev => +(prev + 0.1).toFixed(1));
      } else {
        setScale(prev => +(prev - 0.1).toFixed(1));
      }
    };
  }, []);

  const handleFormSave = data => {
    dispatch({
      type: 'editorModal/modPointData',
      payload: {...curPoint, item: {...curPoint.item, config: data}},
    });
  };

  /** 为了支持文本双击编辑 */
  const handleTextFormSave = text => {
    dispatch({
      type: 'editorModal/modPointData',
      payload: {
        ...curPoint,
        item: {...curPoint.item, config: {...curPoint.item.config, text}},
      },
    });
  };

  useEffect(() => {
    window.handleTextUpdate = handleTextFormSave;
  }, [curPoint]);

  /** 文本双击编辑 end */

  const clearData = () => {
    dispatch({type: 'editorModal/clearAll'});
  };

  const changeRightColla = useMemo(() => {
    return c => {
      setRightColla(c);
    };
  }, []);

  const modePageConfig = useCallback(payload => {
    dispatch({
      type: 'editorModal/modePageConfig',
      payload,
    });
  }, []);

  const redohandler = () => {
    dispatch(ActionCreators.redo());
  };

  const undohandler = () => {
    dispatch(ActionCreators.undo());
  };

  const newPage = useCallback(() => {
    dispatch({
      type: 'editorModal/createNewPage',
    });
  }, []);

  const importTpl = data => {
    dispatch({
      type: 'editorModal/importTplData',
      payload: data,
    });
  };

  useEffect(() => {
    if (pstate?.curPoint && pstate.curPoint.status === 'inToCanvas') {
      setRightColla(false);
    }
  }, [pstate?.curPoint]);

  const allType = useMemo(() => {
    let arr = [];
    _template.base.forEach(v => {
      arr.push(v.type);
    });
    return arr;
  }, []);

  const ref = useRef(null);
  const renderRight = useMemo(() => {
    return (
      <div ref={ref} className={styles.attrSetting}
           style={{transition: 'all ease-in-out 0.5s', transform: rightColla ? 'translate(100%,0)' : 'translate(0,0)'}}>
        {pointData.length && curPoint ? (
          <>
            <div className={styles.tit}>
              {intl.formatMessage({id: 'dr.attrSetting'})}{' '}
              <Tag color="blue">{cpNameSchema[curPoint.item.type]}</Tag>
            </div>
            <FormEditor config={curPoint.item.editableEl} uid={curPoint.id} defaultValue={curPoint.item.config}
                        onSave={handleFormSave} rightPannelRef={ref} sourcedata={sourcedata}/>
          </>
        ) : (
          <div style={{paddingTop: '100px'}}>
            <Result status="404" title="还没有数据哦" subTitle="赶快拖拽组件来生成你的合同吧～"/>
          </div>
        )}
      </div>
    );
  }, [
    curPoint,
    sourcedata,
    handleFormSave,
    pointData.length,
    rightColla,
  ]);

  const mousemovefn = useMemo(() => {
    return e => {
      if (diffmove.move) {
        let diffx;
        let diffy;
        const newX = e.clientX;
        const newY = e.clientY;
        diffx = newX - diffmove.start.x;
        diffy = newY - diffmove.start.y;
        setDiffMove({
          start: {
            x: newX,
            y: newY,
          },
          move: true,
        });
        setDragState(prev => {
          return {
            x: prev.x + diffx,
            y: prev.y + diffy,
          };
        });
      }
    };
  }, [diffmove.move, diffmove.start.x, diffmove.start.y]);

  const mouseupfn = useMemo(() => {
    return () => {
      setDiffMove({
        start: {x: 0, y: 0},
        move: false,
      });
    };
  }, []);

  const mousedownfn = useMemo(() => {
    return e => {
      if (e.target === containerRef.current) {
        setDiffMove({
          start: {
            x: e.clientX,
            y: e.clientY,
          },
          move: true,
        });
      }
    };
  }, []);

  const onwheelFn = useMemo(() => {
    return e => {
      if (e.deltaY < 0) {
        setDragState(prev => ({
          x: prev.x,
          y: prev.y + 40,
        }));
      } else {
        setDragState(prev => ({
          x: prev.x,
          y: prev.y - 40,
        }));
      }
    };
  }, []);

  useEffect(() => {
    if (diffmove.move && containerRef.current) {
      containerRef.current.style.cursor = 'move';
    } else {
      containerRef.current.style.cursor = 'default';
    }
  }, [diffmove.move]);

  const changeCollapse = useMemo(() => {
    return c => {
      setCollapsed(c);
    };
  }, []);

  const handleTabClick = key => {
    changeCollapse(false);
  };

  const [components, setComponents] = useState(() => {
    const _baseList = _template.base.filter(v => !v.disable);
    return [
      {
        key: '1',
        name: 'base',
        cn: '基础',
        list: _baseList,
        all: _baseList,
      }
    ];
  });

  const handleLoadMore = type => {
    setComponents(prev => {
      return prev.map(v => (v.name === type ? {...v, list: v.all} : v));
    });
  };

  const handleDoubleClickItem = useMemo(() => {
    return v => {
      console.log("handleDoubleClickItem", v, pointData);
      // 生成位置数组
      const posArr = pointData.map(v => v.point.h + v.point.y);
      const maxY = posArr.length ? Math.max(...posArr) : 0;
      dispatch({
        type: 'editorModal/addPointData',
        payload: {
          id: uuid(6, 10),
          item: {...v},
          point: {
            i: `x-${pointData.length}`,
            x: 0,
            y: maxY,
            w: v.w,
            h: v.h,
            isBounded: true,
          },
          status: 'inToCanvas',
        },
      });
    };
  }, [pointData]);

  const tabRender = useMemo(() => {
    if (collapsed) {
      return (
        <>
          <TabPane tab={generateHeader('base', '')} key="1"></TabPane>
        </>
      );
    } else {
      return (
        <>
          {components.map(item => {
            const {name, key, cn, list, all} = item;
            return (
              <TabPane tab={generateHeader(name, cn)} key={key} style={{paddingRight: 10, paddingLeft: 10}}>
                <Row>
                  {list.map((value, i) => {
                    return !value.disable ? (
                      <Col span={12}>
                        <TargetBox item={value} key={i} canvasId={canvasId} onDoubleClick={handleDoubleClickItem}>
                          <div>
                            <img style={{width: '100%'}} src={value.icon}/>
                          </div>
                        </TargetBox>
                      </Col>) : null;
                  })}
                </Row>
                {list.length < all.length && (
                  <div style={{textAlign: 'center', width: '100%', marginTop: '16px'}}>
                    <Button type="primary" shape="round" onClick={() => handleLoadMore(name)}> 加载更多 </Button>
                  </div>
                )}
              </TabPane>
            );
          })}
        </>
      );
    }
  }, [canvasId, collapsed, generateHeader, schema, _template]);

  // sdk相关控制
  const showAvatorList = false;

  return (
    <div className={styles.editorWrap}>
      <HeaderComponent redohandler={redohandler} undohandler={undohandler} pointData={pointData}
                       clearData={clearData} location={props.location} importTpl={importTpl} onNewPage={newPage}
                       pageConfig={pageConfig} modePageConfig={modePageConfig}/>
      <div className={styles.container}>
        <div className={styles.list} id="step-4"
             style={{
               transition: 'all ease-in-out 0.5s',
               position: 'absolute',
               width: collapsed ? '60px' : '300px',
               overflow: 'hidden',
               zIndex: 200,
               boxShadow: 'none',
             }}>
          {showAvatorList && <AvatorGroup collapsed={collapsed}/>}
          <div className={styles.componentList}>
            <Tabs className="editorTabclass" onTabClick={handleTabClick} defaultActiveKey="1" tabPosition={'left'}>
              {tabRender}
            </Tabs>
          </div>
          <div className={styles.collapsed} style={{position: 'absolute', bottom: '100px', left: '25px'}}
               onClick={() => changeCollapse(!collapsed)}>
            {collapsed ? <DoubleRightOutlined/> : <DoubleLeftOutlined/>}
          </div>
        </div>
        <div style={{width: collapsed ? '60px' : '300px', transition: 'all ease-in-out 0.5s'}}></div>
        <div id="calibration" className={styles.tickMark} ref={containerRef} onMouseDown={mousedownfn}
             onMouseUp={mouseupfn} onMouseMove={throttle(mousemovefn, 500)} onMouseLeave={mouseupfn}
             onWheel={onwheelFn}>
          <div className={styles.tickMarkTop}>
            <Calibration direction="up" id="calibrationUp" multiple={scaleNum}/>
          </div>
          <div className={styles.tickMarkLeft}>
            <Calibration direction="right" id="calibrationRight" multiple={scaleNum}/>
          </div>
          <SourceBox dragState={dragState} curPoint={curPoint} setDragState={setDragState} scaleNum={scaleNum}
                     setScale={setScale} canvasId={canvasId} allType={allType}/>
          <CanvasControl scaleNum={scaleNum} handleSlider={handleSlider} backSize={backSize}/>
        </div>
        {renderRight}
        <div
          className={styles.rightcolla}
          style={{
            position: 'absolute',
            right: rightColla ? 0 : '304px',
            transform: 'translate(0,-50%)',
            transition: 'all ease-in-out 0.5s',
          }}
          onClick={() => changeRightColla(!rightColla)}>
          {!rightColla ? <DoubleRightOutlined/> : <DoubleLeftOutlined/>}
        </div>
      </div>
    </div>
  );
};

export default connect(state => {
  return {pstate: state.editorModal};
})(Container);

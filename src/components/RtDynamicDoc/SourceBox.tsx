import React, {memo, useEffect, useState, useMemo, useCallback} from 'react';
import {
  message,
  Modal,
  Button,
  Form,
  Input,
  Radio,
  Popover,
  Tag,
  Popconfirm,
} from 'antd';
import {
  LayoutOutlined,
  EyeOutlined,
  DeleteOutlined,
  EyeInvisibleOutlined,
  HolderOutlined,
} from '@ant-design/icons';
import {useDrop} from 'react-dnd';
import Draggable, {DraggableData, DraggableEvent} from 'react-draggable';
import {ItemCallback, Layout} from 'react-grid-layout';
import {connect} from 'dva';
import ViewRender from './components/ViewRender';
import {CodeEditor} from './components/EditTable';
import {uuid, serverUrl} from './utils/tool';
import req from './utils/req';
import {Dispatch, useIntl} from 'umi';
import {StateWithHistory} from 'redux-undo';
import {Menu, Item, MenuProvider} from 'react-contexify';
import classnames from 'classnames';
import {cpNameSchema} from './components/BasicShop/template';
import 'react-contexify/dist/ReactContexify.min.css';
import styles from './index.less';

interface SourceBoxProps {
  pstate: {
    pointData: {
      id: string;
      item: any;
      point: any;
      visible: 'hidden' | 'visible' | '';
      isMenu?: any;
    }[];
    curPoint: any;
    pageConfig: any;
    sourcedata: any;
    showGrid: boolean;
  };
  cstate: {
    pointData: {
      id: string;
      item: any;
      point: any;
      visible: 'hidden' | 'visible' | '';
    }[];
    curPoint: any;
  };
  scaleNum: number;
  curPoint: {
    id: string;
    item: any;
    point: any;
    visible: 'hidden' | 'visible' | '';
  };
  canvasId: string;
  allType: string[];
  dispatch: Dispatch;
  setScale: (size: number) => void;
  dragState: { x: number; y: number };
  setDragState: React.Dispatch<React.SetStateAction<{
    x: number;
    y: number;
  }>>;
}

const SourceBox = memo((props: SourceBoxProps) => {
  const {
    pstate,
    scaleNum,
    canvasId,
    allType,
    curPoint,
    dispatch,
    dragState,
    setDragState,
    cstate,
  } = props;

  const pointData = pstate ? pstate.pointData : [];
  const cpointData = cstate ? cstate.pointData : [];
  const pageConfig = pstate ? pstate.pageConfig : {};
  const sourcedata = pstate ? pstate.sourcedata : [];
  const showGrid = pstate && pstate.showGrid;
  const intl = useIntl();

  // @ts-ignore
  const [size, setSize] = useState([592.28, 841.89]);
  const [{isOver}, drop] = useDrop({
    accept: allType,
    drop: (item: any, monitor) => {
      let parentDiv: any = document.getElementById(canvasId)
      let pointRect = parentDiv.getBoundingClientRect()
      let top = pointRect.top
      let pointEnd: any = monitor.getSourceClientOffset()
      let y = pointEnd.y < top ? 0 : pointEnd.y - top
      let x = item.type === 'Fix' ? 20 : 0;
      let cellHeight = 2
      // 转换成网格规则的坐标和大小
      let gridY = Math.ceil(y / cellHeight);
      dispatch({
        type: 'editorModal/addPointData',
        payload: {
          id: uuid(6, 10),
          item,
          point: {
            i: `x-${pointData.length}`,
            x,
            y: gridY,
            w: item.w,
            h: item.h,
            isBounded: true,
          },
          status: 'inToCanvas',
        },
      });
    },
    collect: monitor => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
      item: monitor.getItem(),
    }),
  });

  const handleCurItemSelect = (id: string) => {
    setTimeout(() => {
      // @ts-ignore
      window.dr_stop = 0;
      const curPointData = pointData.filter(item => item.id === id)[0];
      dispatch({
        type: 'editorModal/togglePointData',
        payload: {...curPointData},
      });
    }, 0);
  };

  const onLayoutChange = (layout: Layout[]) => {
    if (layout.length) {
      dispatch({
        type: 'editorModal/updatePointData',
        payload: layout,
      });
    }
  };

  const dragStop: ItemCallback = (
    layout,
    oldItem,
    newItem,
    placeholder,
    e,
    element: any,
  ) => {
    // 此处为了兼容特殊组件
    // const curPointData = pointData.filter(item => item.id === newItem.i)[0];
    // console.log(curPointData)
    // // if(curPointData.item.type === 'Fix') {
    // dispatch({
    //   type: 'editorModal/modPointData',
    //   payload: {...curPointData}
    // });
    // }
    // 提取真正的y坐标
    // let reg = /\(.*,\s?([0-9]+).*\)/;
    // let realY = +element.style.transform.match(reg)[1];
    // dispatch({
    //   type: 'editorModal/modPointData',
    //   payload: { ...curPointData, point: { ...newItem, y: realY } }
    // });
    // dispatch({
    //   type: 'editorModal/togglePointData',
    //   payload: { ...curPointData },
    // });
  };

  const onDragStart: ItemCallback = (
    layout,
    oldItem,
    newItem,
    placeholder,
    e,
    element,
  ) => {
    handleCurItemSelect(newItem.i);
  };

  const onResizeStop: ItemCallback = (
    layout,
    oldItem,
    newItem,
    placeholder,
    e,
    element,
  ) => {
    // 此处暂时不需要, 已经通过更优雅的方式解决
    // const curPointData = pointData.filter(item => item.id === newItem.i)[0];
    // dispatch({
    //   type: 'editorModal/modPointData',
    //   payload: { ...curPointData, point: newItem },
    // });
  };

  const handleClearCurState = (e: React.MouseEvent<HTMLButtonElement>) => {
    const {id, className} = e.nativeEvent.target as any;
    if (id === 'js_canvasWrap' || className === 'react-grid-layout') {
      dispatch({type: 'editorModal/clearCurPointData'});
    }
  };

  const handleContextMenuDel = () => {
    if (pstate.curPoint) {
      dispatch({
        type: 'editorModal/delPointData',
        payload: {id: pstate.curPoint.id},
      });
    }
  };

  const handleContextMenuCopy = () => {
    if (pstate.curPoint) {
      dispatch({
        type: 'editorModal/copyPointData',
        payload: {id: pstate.curPoint.id},
      });
    }
  };

  const handleContextMenuLayer = (action: 'top' | 'down') => {
    if (pstate.curPoint) {
      dispatch({
        type: 'editorModal/changeLayerPointData',
        payload: {id: pstate.curPoint.id, action},
      });
    }
  };

  const onConTextClick = (type: string) => {
    if (!pstate.curPoint) {
      message.error('请选择组件');
      return;
    }
    if (type === 'del') {
      handleContextMenuDel();
    } else if (type === 'copy') {
      handleContextMenuCopy();
    } else if (type === 'top' || type === 'down') {
      handleContextMenuLayer(type);
    }
  };

  const MyAwesomeMenu = useCallback(
    () => (
      <Menu id="menu_id">
        <Item onClick={() => onConTextClick('copy')}>复制</Item>
        <Item onClick={() => onConTextClick('del')}>删除</Item>
        <Item onClick={() => onConTextClick('top')}>上移一层</Item>
        <Item onClick={() => onConTextClick('down')}>下移一层</Item>
      </Menu>
    ),
    [onConTextClick],
  );

  useEffect(() => {
    function pasteFn(event: any) {
      let items = event.clipboardData && event.clipboardData.items;
      if (items && items.length) {
        // 检索剪切板items
        let item: any = Array.from(items).pop();
        if (item.type.indexOf('image') !== -1) {
          let file = item.getAsFile();
          const formData = new FormData();
          formData.append('file', file, file.name);
          req.post('/files/upload/free', formData).then((res: any) => {
            const img = new Image();
            img.src = res.url;
            img.onload = function () {
              let realH = Math.round(img.height / 2),
                realW = Math.round((24 * img.width) / 375),
                w = img.width > 375 ? 24 : realW,
                h = Math.round((realH / realW) * w);

              dispatch({
                type: 'editorModal/addPointData',
                payload: {
                  id: uuid(6, 10),
                  item: {
                    category: 'base',
                    config: {
                      align: 'center',
                      imgUrl: [
                        {
                          uid: '001',
                          name: file.name,
                          status: 'done',
                          url: res.url,
                        },
                      ],
                      round: 0,
                      subTitColor: 'rgba(0,0,0,1)',
                      subTitFontSize: 16,
                      subTitFontWeight: '400',
                      subTitText: '',
                      titColor: 'rgba(0,0,0,1)',
                      titFontSize: 20,
                      titFontWeight: '400',
                      titText: '',
                      translate: [0, 0],
                    },
                    h,
                    type: 'Image',
                  },
                  point: {
                    i: `x-${pointData.length}`,
                    x: 0,
                    y: 300,
                    w,
                    h,
                    isBounded: true,
                  },
                  status: 'inToCanvas',
                },
              });
            };
          });
        }
      }
      // 此时file就是剪切板中的图片文件
    }

    document.addEventListener('paste', pasteFn, false);
    return () => {
      document.removeEventListener('paste', pasteFn, false);
    };
  }, []);

  const opacity = isOver ? 0.7 : 1;

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDataModalVisible, setIsDataModalVisible] = useState(false);
  const [dataType, setDataType] = useState('0');
  const [form] = Form.useForm();

  const handleOk = () => {
    req.post('/vip/sourcedata/save', {sourcedata}).then(res => {
    });
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleAddData = () => {
    setIsDataModalVisible(true);
    form.resetFields();
    setDataType('0');
  };

  const onEditData = (row: any) => {
    const type = row.type + '';
    form.setFieldsValue({...row, type});
    setDataType(type);
    setIsDataModalVisible(true);
  };

  const onRowDel = (id: string) => {
    Modal.confirm({
      content: '确认要删除吗?',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        dispatch({
          type: 'editorModal/delSourceData',
          payload: id,
        });
      },
    });
  };

  const handleDataOk = () => {
    form
      .validateFields()
      .then(values => {
        // 如果是静态数据源, 校验是否为正确的json格式
        if (values.type !== '1') {
          console.log(JSON.parse(values.data));
        }
        if (values.sourceId) {
          dispatch({
            type: 'editorModal/editSourceData',
            payload: {...values},
          });
        } else {
          dispatch({
            type: 'editorModal/addSourceData',
            payload: {
              ...values,
              sourceId: uuid(8, 16),
              type: !values.type ? 0 : 1,
            },
          });
        }
        form.resetFields();
        setIsDataModalVisible(false);
      })
      .catch(errorInfo => {
        if (!errorInfo.errorFields) {
          message.error('请输入正确的json格式');
        }
      });
  };

  const handleDataCancel = () => {
    setIsDataModalVisible(false);
  };

  const handleTypeToggle = (e: Event) => {
    setDataType((e.target as any).value);
  };

  const handleDelItem = (item: any) => {
    dispatch({
      type: 'editorModal/delPointData',
      payload: {id: item.id},
    });
  };

  const handleVisibleItem = (item: any, type: 'visible' | 'hidden') => {
    dispatch({
      type: 'editorModal/modPointVisible',
      payload: {id: item.id, visible: type},
    });
  };

  const pageNavs = (
    <div className={styles.pageNavWrap}>
      {pointData.map((v, i) => {
        return (
          <div key={v.id}
               className={classnames(
                 styles.cp,
                 curPoint?.id === v.id && styles.selected,
               )}>
            <div className={styles.tit} onClick={() => handleCurItemSelect(v.id)}>
              {v.item?.config?.cpName}{' '}
              <Tag color="blue">{cpNameSchema[v.item?.type]}</Tag>
            </div>
            <div className={styles.control}>
              {v.visible === 'hidden' ? (
                <EyeInvisibleOutlined onClick={() => handleVisibleItem(v, 'visible')}/>
              ) : (
                <EyeOutlined onClick={() => handleVisibleItem(v, 'hidden')}/>
              )}
              <Popconfirm
                title="确认要删除此组件吗?"
                onConfirm={() => handleDelItem(v)}
                okText="是"
                cancelText="否">
                <DeleteOutlined/>
              </Popconfirm>
            </div>
          </div>
        );
      })}
    </div>
  );

  const render = useMemo(() => {
    return (
      <Draggable position={dragState} handle=".js_box"
                 onStop={(e: DraggableEvent, data: DraggableData) => {
                   setDragState({x: data.x, y: data.y});
                 }}>
        <div className={styles.canvasBox} id="step-6" style={{width: size[0]}}>
          <div style={{transform: `scale(${scaleNum})`}}>
            <MenuProvider id="menu_id">
              <div style={{position: 'relative', width: '100%', height: size[1]}}>
                <div id={canvasId} className={styles.canvas} ref={drop}
                     style={{
                       width: size[0],
                       minHeight: size[1],
                       opacity,
                       backgroundColor: 'transparent',
                       backgroundImage: pageConfig.bgImage && pageConfig.bgImage[0] ? `url(${pageConfig.bgImage[0].url})` : '',
                       backgroundSize: pageConfig.bgSize ? pageConfig.bgSize : '100%',
                       backgroundRepeat: pageConfig.bgRepeat ? pageConfig.bgRepeat : 'no-repeat',
                     }}>
                  <div id="js_canvasWrap" onClick={handleClearCurState}
                       style={{
                         position: 'absolute',
                         width: '100%',
                         height: '100%',
                         backgroundImage: showGrid ? 'linear-gradient(90deg, #f0f0f0 5%,transparent 0),linear-gradient(#f0f0f0 5%, transparent 0)' : '',
                         backgroundSize: showGrid ? '15.625px 15.625px' : 'contain',
                         backgroundRepeat: showGrid ? 'repeat' : 'inherit',
                       }}></div>
                  <div id="js_renderWrap" onClick={handleClearCurState} className={styles.a4RenderWrap}>
                    {/*{pointData.length > 0 ? (*/}
                      <ViewRender
                        pointData={pointData}
                        pageData={pageConfig}
                        width={size[0]}
                        scale={scaleNum}
                        isEdit={true}
                        dragStop={dragStop}
                        onDragStart={onDragStart}
                        onResizeStop={onResizeStop}
                        onLayoutChange={onLayoutChange}/>
                    {/*) : null}*/}
                  </div>
                </div>
              </div>
            </MenuProvider>
          </div>
        </div>
      </Draggable>
    );
  }, [
    canvasId,
    // canvasHeight,
    cpointData,
    dragState,
    dragStop,
    drop,
    onDragStart,
    onResizeStop,
    opacity,
    pointData,
    scaleNum,
    setDragState,
  ]);
  return (
    <>
      {render}
      {/* 右键菜单 */}
      <MyAwesomeMenu/>
      {/* 画布控件 */}
      <Draggable>
        <div className={styles.pageSetting}>
          <div className={styles.holdBtn}>
            <HolderOutlined/>
          </div>
          <Popover
            content={pageNavs}
            title={`图层管理(组件数: ${pointData.length})`}
            placement="right"
          >
            <Button size="small" style={{marginTop: 12}}>
              <LayoutOutlined/>
            </Button>
          </Popover>
        </div>
      </Draggable>
      <Modal
        title={intl.formatMessage({id: 'dr.editDataSource'})}
        visible={isDataModalVisible}
        okText={intl.formatMessage({id: 'dr.save'})}
        cancelText={intl.formatMessage({id: 'dr.cancel'})}
        onOk={handleDataOk}
        onCancel={handleDataCancel}
        width={850}
        destroyOnClose
      >
        <Form form={form}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <Form.Item label={intl.formatMessage({id: 'dr.sourceId'})} name="sourceId">
              <Input disabled/>
            </Form.Item>
            <Form.Item
              label={intl.formatMessage({id: 'dr.sourceField'})}
              name="field"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage(
                    {id: 'dr.cpInfoError'},
                    {text: intl.formatMessage({id: 'dr.sourceField'})},
                  ),
                },
              ]}
            >
              <Input
                placeholder={intl.formatMessage(
                  {id: 'dr.cpInfoError'},
                  {text: intl.formatMessage({id: 'dr.sourceField'})},
                )}
              />
            </Form.Item>
            <Form.Item
              label={intl.formatMessage({id: 'dr.sourceName'})}
              name="name"
              rules={[
                {
                  required: true,
                  message: intl.formatMessage(
                    {id: 'dr.cpInfoError'},
                    {text: intl.formatMessage({id: 'dr.sourceName'})},
                  ),
                },
              ]}
            >
              <Input
                placeholder={intl.formatMessage(
                  {id: 'dr.cpInfoError'},
                  {text: intl.formatMessage({id: 'dr.sourceName'})},
                )}
              />
            </Form.Item>
          </div>

          <Form.Item label={intl.formatMessage({id: 'dr.sourceType'})} name="type">
            <Radio.Group defaultValue="0" onChange={handleTypeToggle}>
              <Radio.Button value="0">
                {intl.formatMessage({id: 'dr.static'})}
              </Radio.Button>
              <Radio.Button value="1">
                {intl.formatMessage({id: 'dr.dynamic'})}
              </Radio.Button>
            </Radio.Group>
          </Form.Item>
          {dataType !== '1' ? (
            <Form.Item label={intl.formatMessage({id: 'dr.sourceData'})} name="data"
                       rules={[
                         {
                           required: true,
                           message: intl.formatMessage(
                             {id: 'dr.cpInfoError'},
                             {text: intl.formatMessage({id: 'dr.sourceData'})},
                           ),
                         },
                       ]}>
              <CodeEditor/>
            </Form.Item>
          ) : (
            <>
              <Form.Item
                label={intl.formatMessage({id: 'dr.sourceData'})}
                name="data"
                initialValue={`${serverUrl}/api/v0/dooring/sourcedata/test?type=imgList&payload=2022`}
                rules={[
                  {
                    required: true,
                    message: intl.formatMessage(
                      {id: 'dr.cpInfoError'},
                      {text: intl.formatMessage({id: 'dr.sourceData'})},
                    ),
                  },
                ]}
              >
                <Input.TextArea rows={3}/>
              </Form.Item>
              <div style={{paddingLeft: 60, marginTop: -16, color: 'red'}}>
                {' '}
                以上为测试动态数据源的api地址和参数,
                type代表数据源对接的组件类型, 目前提供了imgList测试数据,
                企业可二次扩展
              </div>
            </>
          )}
        </Form>
      </Modal>
    </>
  );
});

export default connect((state: StateWithHistory<any>) => ({
  pstate: state.editorModal,
  cstate: state.editorPcModal,
}))(SourceBox);

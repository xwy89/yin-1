import React, { memo, useState, useEffect } from 'react';
import { Modal, Button, Tabs, Empty, message } from 'antd';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { saveAs } from 'file-saver';
import Loading from '../LoadingCp';
import req from '../../utils/req';
import { serverUrl } from '../../utils/tool';
import cateTpl from './cate';
import styles from './index.less';

const { TabPane } = Tabs;

export default memo(function ModalTpl(props) {
  const { showModalTpl, onSelectTpl, onCloseModalTpl } = props;
  const [isLoading, setLoading] = useState(false);
  const [tpls, setTpls] = useState([]);
  const [allTpls, setAllTpls] = useState([]);
  const [cates, setCates] = useState({});

  const useTpl = tid => {
    const config = {
      title: '元器温馨提示',
      content: (
        <div>导入模板会在已有页面追加元素，如画布中元素不需要, 可及时清空~</div>
      ),
      okText: '确定导入',
      cancelText: '去清空',
      onOk() {
        setLoading(true);
        req
          .get(`/visible/tpl/get?tid=${tid}`)
          .then(res => {
            res &&
              onSelectTpl &&
              onSelectTpl({
                tpl: res.tpl,
                pageConfig: res.pageConfig || { title: res.name },
              });
            setLoading(false);
            onCloseModalTpl();
          })
          .catch(err => {
            setLoading(false);
          });
      },
    };
    Modal.confirm(config);
  };

  const handlePaneChange = key => {
    setTpls(cates[key] || []);
  };

  const exportAll = () => {
    const jsonStr = JSON.stringify(allTpls);
    const blob = new Blob([jsonStr], { type: 'text/plain;charset=utf-8' });
    saveAs(blob, 'template.json');
  };

  return (
    <Modal
      title={
        <div className={styles.tplTitle}>
          选择模板
          {/*<Button*/}
          {/*  type="primary"*/}
          {/*  style={{*/}
          {/*    width: '160px',*/}
          {/*    float: 'right',*/}
          {/*    marginRight: '30px',*/}
          {/*    marginTop: '-4px',*/}
          {/*    textAlign: 'center'*/}
          {/*  }}*/}
          {/*  onClick={exportAll}>*/}
          {/*  一键导出所有模板*/}
          {/*</Button>*/}
        </div>
      }
      visible={showModalTpl}
      onCancel={onCloseModalTpl}
      destroyOnClose={true}
      width={930}
      footer={null}
    >
      <div className={styles.tplWrap}>
        {!isLoading ? (
          <Tabs
            tabPosition="left"
            defaultActiveKey="其他"
            onChange={handlePaneChange}
          >
            {cateTpl.map((item, i) => {
              return (
                <TabPane tab={item} key={item}>
                  <div
                    style={{
                      maxHeight: '480px',
                      width: '100%',
                      overflow: 'auto',
                      display: 'flex',
                      flexWrap: 'wrap',
                    }}
                  >
                    {tpls.length ? (
                      tpls.map((item, i) => {
                        return (
                          <div className={styles.tpl} key={i}>
                            <img src={item.img} alt="元器可视化" />
                            <div className={styles.btn}>
                              <Button
                                type="primary"
                                onClick={() => useTpl(item.tid)}
                              >
                                立即使用
                              </Button>
                            </div>

                            <CopyToClipboard
                              text={`${serverUrl}/h5?tid=${item.tid}&isTpl=1`}
                              onCopy={() => {
                                message.success('已复制到剪切板');
                              }}
                            >
                              <div
                                className={styles.btn}
                                style={{ marginTop: '40px' }}
                              >
                                <Button>复制链接</Button>
                              </div>
                            </CopyToClipboard>
                          </div>
                        );
                      })
                    ) : (
                      <div style={{ marginLeft: '160px', marginTop: '160px' }}>
                        <Empty description="还没有该品类模板哦, 我们正在飞速配置中..." />
                      </div>
                    )}
                  </div>
                </TabPane>
              );
            })}
          </Tabs>
        ) : (
          <div
            style={{
              display: 'flex',
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
              height: '360px',
            }}
          >
            <Loading />
          </div>
        )}
      </div>
    </Modal>
  );
});

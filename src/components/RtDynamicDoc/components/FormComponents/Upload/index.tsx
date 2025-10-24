import React from 'react';
import {Upload, Modal, message, Tabs, Button} from 'antd';
import {
  CheckCircleFilled,
  CloseCircleFilled,
  ExclamationCircleOutlined,
} from '@ant-design/icons';
// @ts-ignore
import Cropper from 'react-cropper-pro';
import classnames from 'classnames';
import {
  UploadFile,
  RcFile,
} from 'antd/lib/upload/interface';
import {uuid} from '../../../utils/tool';
import styles from './index.less';
import {
  addFileBoxList,
  delFileBoxList,
  getFileBoxList,
  uploadFile,
} from '../../../utils/api';

const {TabPane} = Tabs;

function getBase64(file: File | Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
}

interface PicturesWallType {
  fileList?: UploadFile<any>[];
  action?: string;
  headers?: any;
  withCredentials?: boolean;
  maxLen?: number;
  onChange?: (v: any) => void;
  onRemove?: (v: any) => void;
  cropRate?: number | boolean;
  isCrop?: boolean;
  isShowBed?: boolean;
}

class PicturesWall extends React.Component<PicturesWallType> {
  state = {
    previewVisible: false,
    previewImage: '',
    wallModalVisible: false,
    previewTitle: '',
    imgBed: {
      my: [],
    },
    curSelectedImg: '',
    fileList: this.props.fileList || [],
  };

  handleCancel = () => this.setState({previewVisible: false});

  handleModalCancel = () => this.setState({wallModalVisible: false});

  handlePreview = async (file: UploadFile<any>) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj!);
    }

    this.setState({
      previewImage: file.url || file.preview,
      previewVisible: true,
      previewTitle:
        file.name || file.url!.substring(file.url!.lastIndexOf('/') + 1),
    });
  };

  handleWallSelect = (url: string) => {
    this.setState({
      wallModalVisible: true,
    });
  };

  handleImgSelected = (url: string) => {
    this.setState({
      curSelectedImg: url,
    });
  };

  handleWallShow = () => {
    this.setState({
      wallModalVisible: true,
    });
  };

  handleModalOk = () => {
    if (this.state.curSelectedImg) {
      const fileList = [
        {
          uid: uuid(8, 16),
          name: '元器图片库',
          status: 'done',
          url: this.state.curSelectedImg,
        },
      ];
      this.props.onChange && this.props.onChange(fileList);
      this.setState({fileList, wallModalVisible: false});
      return;
    }
    this.setState({wallModalVisible: false});
  };

  handleRemove = () => {
    this.props.onChange && this.props.onChange([]);
  };

  handleBeforeUpload = (file: RcFile) => {
    const isJpgOrPng =
      file.type === 'image/svg+xml' ||
      file.type === 'image/jpeg' ||
      file.type === 'image/png' ||
      file.type === 'image/jpg' ||
      file.type === 'image/gif';
    if (!isJpgOrPng) {
      message.error('只能上传格式为jpeg/png/gif/svg的图片');
    }
    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error('图片必须小于5MB!');
    }
    return isJpgOrPng && isLt5M;
  };

  handleDel = (url: string) => {
    Modal.confirm({
      title: '温馨提示',
      icon: <ExclamationCircleOutlined/>,
      content: '确定要删除这张图片吗?',
      okText: '确认',
      cancelText: '取消',
      zIndex: 99999,
      onOk: () => {
        delFileBoxList(url).then(res => {
          getFileBoxList().then(res => {
            if (res.data) {
              let newArr: string[];
              newArr = [];
              res.data.filter(function (item: any) {
                newArr.push(item.url);
              });
              this.setState({
                imgBed: {
                  my: newArr,
                },
              });
            }
          });
        });
      },
    });
  };

  componentDidMount() {

  }

  handleImgChange = (file: any) => {
    console.log(file);
    const isLt5M = file.size / 1024 / 1024 < 5;
    if (!isLt5M) {
      message.error('图片必须小于5MB!');
    }
    if (file && isLt5M) {
      const {uid, name} = file;
      const formData = new FormData();
      formData.append('file', file, `${uuid(8, 10)}.jpg`);

      uploadFile(formData, (url: string) => {
        const fileList = [{uid, name, url}];
        this.setState({fileList});
        this.props.onChange && this.props.onChange(fileList);
        console.log(url);
      });

      // req.post('/tools/storage/upload', formData).then((res: any) => {
      //   if (res) {
      //     let {url} = res;
      //     const fileList = [{uid, name, url}];
      //     this.setState({fileList});
      //     this.props.onChange && this.props.onChange(fileList);
      //     console.log(url);
      //   }
      // });
    }
  };

  render() {
    const {
      previewVisible,
      previewImage,
      fileList,
      previewTitle,
      wallModalVisible,
      imgBed,
      curSelectedImg,
    } = this.state;
    const {isShowBed = true} = this.props;

    let _this = this;

    const uploadprops = {
      name: 'file',
      showUploadList: false,
      beforeUpload(file: File) {
        // 个人图片库上限50张
        if (_this.state.imgBed.my.length >= 50) {
          message.error('您的图片库已超过50张上限, 请联系管理员升级账号');
          return false;
        }
        // 图片格式校验
        const isJpgOrPng =
          file.type === 'image/jpeg' ||
          file.type === 'image/png' ||
          file.type === 'image/jpg' ||
          file.type === 'image/gif';
        if (!isJpgOrPng) {
          message.error('只能上传格式为jpeg/png/gif的图片');
        }
        const isLt5M = file.size / 1024 / 1024 < 5;
        if (!isLt5M) {
          message.error('图片必须小于5MB!');
        }
        if (isJpgOrPng && isLt5M) {
          const formData = new FormData();
          formData.append('file', file, `${uuid(8, 10)}.jpg`);
          uploadFile(formData, (url: string) => {
            addFileBoxList({id: uuid(8, 16), url: url}).then(res => {
              getFileBoxList().then(res => {
                if (res.data) {
                  let newArr: string[];
                  newArr = [];
                  res.data.filter(function (item: any) {
                    newArr.push(item.url);
                  });
                  _this.setState({
                    imgBed: {
                      my: newArr,
                    },
                  });
                }
              });
            });
          });
          return true;
        }
        return false;
      },
    };

    // sdk相关
    const sdk_upload_api =
      window.sdkOpt && window.sdkOpt.isOpen && window.sdkOpt.uploadApi;

    return (
      <>
        <Cropper
          onChange={this.handleImgChange}
          imgData={fileList && fileList[0] && fileList[0].url}
          onDel={this.handleRemove}
        />
        {isShowBed && (
          <div className={styles.wallBtn} onClick={this.handleWallShow}>
            图片库
          </div>
        )}
        <Modal
          visible={previewVisible}
          title={previewTitle}
          footer={null}
          onCancel={this.handleCancel}
        >
          <img alt="预览图片" style={{width: '100%'}} src={previewImage}/>
        </Modal>
        <Modal
          visible={wallModalVisible}
          zIndex={10000}
          title={
            <div>
              图片库
              <span style={{float: 'right', marginRight: '30px'}}>
                <Upload {...uploadprops}>
                  <Button>上传图片</Button>
                </Upload>
              </span>
            </div>
          }
          okText="确定"
          cancelText="取消"
          width={800}
          onCancel={this.handleModalCancel}
          onOk={this.handleModalOk}
        >
          <Tabs
            defaultActiveKey="my"
            tabPosition="left"
            style={{height: 420}}
          >
            <TabPane tab="我的图库" key="my">
              <div className={styles.imgBox}>
                {imgBed.my &&
                imgBed.my.map((item: string, i: number) => {
                  return (
                    <div
                      className={classnames(
                        styles.imgItem,
                        curSelectedImg === item ? styles.seleted : '',
                      )}
                      key={i}
                      onClick={() => this.handleImgSelected(item)}
                    >
                      <img src={item} alt="趣谈前端-h5-dooring"/>
                      <div className={styles.iconWrap}>
                          <span className={styles.iconBtn}>
                            <CheckCircleFilled/>
                          </span>
                        <span
                          className={classnames(styles.iconBtn, styles.del)}
                          style={{
                            visibility:
                              curSelectedImg === item ? 'hidden' : 'unset',
                          }}
                          onClick={() => this.handleDel(item)}
                        >
                            <CloseCircleFilled/>
                          </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabPane>
          </Tabs>
        </Modal>
      </>
    );
  }
}

export default PicturesWall;

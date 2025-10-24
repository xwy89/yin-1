import React from 'react';
import { Upload, message, Button } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import {
  UploadFile,
  UploadChangeParam,
  RcFile,
} from 'antd/lib/upload/interface';
import styles from './index.less';

interface PicturesWallType {
  fileList?: any[];
  action?: string;
  headers?: any;
  withCredentials?: boolean;
  onChange?: (v: any) => void;
  onRemove?: (v: any) => void;
  maxCount?: number;
}

class PicturesWall extends React.Component<PicturesWallType> {
  state = {
    fileList:
      this.props.fileList?.map(item => ({
        uid: item.id,
        name: item.name,
        status: 'done',
        url: item.url,
      })) || [],
  };

  flagFileLisit = (files: any[]) => {
    return files.map(item => {
      const { uid, name } = item;
      const url = item.url || item.response.result.url;
      const ext = name.split('.')[1];
      return {
        id: uid,
        name,
        flag:
          ['jpeg', 'jpg', 'png', 'gif', 'image'].indexOf(ext) > -1
            ? 'image'
            : ['zip', 'rar'].indexOf(ext) > -1
            ? 'zip'
            : ext,
        url,
      };
    });
  };

  handleChange = ({ file, fileList }: UploadChangeParam<UploadFile<any>>) => {
    this.setState({ fileList });
    if (file.status === 'done') {
      this.props.onChange && this.props.onChange(this.flagFileLisit(fileList));
    }
  };

  handleRemove = (file: UploadFile<any>) => {
    const fileList = this.state.fileList.filter(v => v.uid !== file.uid);
    this.setState({ fileList });
    this.props.onChange && this.props.onChange(this.flagFileLisit(fileList));
    return true;
  };

  handleBeforeUpload = (file: RcFile) => {
    const allowScope = [
      'jpeg',
      'jpg',
      'png',
      'gif',
      'image',
      'md',
      'markdown',
      'doc',
      'pdf',
      'zip',
      'rar',
      'ppt',
      'pptx',
    ];
    const ext = file.type ? file.type.split('/')[1] : file.name.split('.')[1];
    const isAllow = allowScope.filter(item => ext.indexOf(item) > -1);
    if (!isAllow) {
      message.error('只能上传格式为jpeg/png/gif/md/doc/pdf/zip/rar的文件');
    }
    const isLt30M = file.size / 1024 / 1024 < 30;
    if (!isLt30M) {
      message.error('文件必须小于30MB!');
    }
    return isAllow && isLt30M;
  };

  render() {
    const { fileList } = this.state;
    const {
      action = `/tools/storage/upload`,
      headers,
      withCredentials = true,
    } = this.props;

    return (
      <>
        {
          <Upload
            className={styles.resourceWrap}
            fileList={fileList}
            multiple={true}
            onChange={this.handleChange}
            onRemove={this.handleRemove}
            name="file"
            action={action}
            withCredentials={withCredentials}
            headers={{
              'x-requested-with': localStorage.getItem('user') || '',
              authorization: localStorage.getItem('token') || '',
              ...headers,
            }}
            beforeUpload={this.handleBeforeUpload}
          >
            <Button
              icon={<UploadOutlined />}
              type="primary"
              style={{ marginBottom: '10px' }}
              onClick={e => {
                const { fileList } = this.state;
                if (
                  this.props.maxCount &&
                  fileList.length >= this.props.maxCount
                ) {
                  message.error('只能上传一个文件');
                  e.stopPropagation();
                }
              }}
            >
              上传
            </Button>
          </Upload>
        }
      </>
    );
  }
}

export default PicturesWall;

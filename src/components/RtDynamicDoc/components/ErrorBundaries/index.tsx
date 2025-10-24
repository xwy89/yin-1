import { message } from 'antd';
import React, { ErrorInfo, PropsWithChildren } from 'react';
import { uuid } from '../../utils/tool';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<PropsWithChildren<{}>, ErrorBoundaryState> {
  constructor(props: PropsWithChildren<{}>) {
    super(props);
    this.state = { hasError: false };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Display fallback UI
    console.log(_error)
    console.log(_info)
    this.setState({ hasError: true });
    // You can also log the error to an error reporting service
    //logErrorToMyService(error, info);
  }

  updatePage = () => {
    window.localStorage.clear();
    window.location.href = '/h5_plus';
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      // return <h1 style={{textAlign: 'center', paddingTop: '100px'}}>
      //         平台已升级, 请清空浏览器缓存和localStorage重新尝试, 欢迎体验最新版Dooring
      //         <div style={{color: '#2F54EB', marginTop: '10px', cursor: 'pointer'}} onClick={this.updatePage}>点此清空缓存并立即更新</div>
      //        </h1>;
      message.error('平台已升级, 当前页面暂时无法使用, 请重新制作页面', 1, () => {
        // window.location.href = '/h5_plus/editor?tid=' + uuid(10, 16);
      })
      return null
    }
    return this.props.children;
  }
}

export default ErrorBoundary;

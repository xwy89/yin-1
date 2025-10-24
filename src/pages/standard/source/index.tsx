import React, { useState } from 'react';
import { Tabs } from 'antd';
import SSHManager from './components/SSHManager';
import DatabaseManager from './components/DatabaseManager';
import './index.less'; // 引入自定义样式文件

const { TabPane } = Tabs;

const SourcePage: React.FC = () => {
  const [activeKey, setActiveKey] = useState('ssh');

  return (
    <div className="source-page">
      <div className="tabs-container">
        <Tabs
          tabPosition="top"
          activeKey={activeKey}
          onChange={(key) => setActiveKey(key)}
          style={{ height: '100%' }}
        >
          <TabPane tab="SSH主机" key="ssh">
            <SSHManager />
          </TabPane>
          <TabPane tab="数据库" key="database">
            {' '}
            <DatabaseManager />
          </TabPane>
        </Tabs>
      </div>
    </div>
  );
};

export default SourcePage;

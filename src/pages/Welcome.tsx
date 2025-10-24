import React from 'react';
import {PageContainer} from '@ant-design/pro-layout';
import {Avatar} from 'antd';
import styles from './Welcome.less';
import {useModel} from "@@/plugin-model/useModel";


const Welcome: React.FC = () => {
  // @ts-ignore
  const {initialState, setInitialState} = useModel('@@initialState');
  // @ts-ignore
  // const {currentUser} = initialState;

  return (
    <PageContainer pageHeaderRender={() => {
      return null
    }}>

      <div className={styles.rowBoxUserInfo}>
        {/*<Avatar size={{xs: 24, sm: 32, md: 40, lg: 64, xl: 80, xxl: 100}} className={styles.avatar}*/}
        {/*        src={currentUser.avatar} alt="avatar"/><span>{currentUser.name}，欢迎回来</span>*/}
      </div>

      <div className={styles.rowBoxListInfo}>
        <div>当前营收入总款</div>
        <div>意向登记统计</div>
        <div>签约统计总数</div>
        <div>项目统计</div>
        <div>空置率统计</div>
      </div>


      <div className={styles.rowBoxOneListInfo}>
        <div>
          今日待办事项
        </div>
        <div className={styles.oneList}>
          <div>合同即将到期 5个</div>
          <div>商户申请退租 3户</div>
          <div>商户申请续租 3户</div>
          <div>商户欠缴 3户</div>
          <div>整改单复核 12个</div>
          <div>个人转企业认证 2个</div>
        </div>
      </div>


    </PageContainer>
  );
};

export default Welcome;

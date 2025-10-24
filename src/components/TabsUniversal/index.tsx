import { Tabs } from 'antd';
import './index.less';

/*
 *Tabs标签
 * }
] */
const TabsUniversal = (props: any) => {
  const { items, activeKey, ...others } = props;

  return (
    <div className="base-table-compoment">
      <Tabs tabBarStyle={{ borderBottom: 'unset !important' }} items={items} activeKey={activeKey} centered tabBarGutter={10}
        {...others} />
    </div>
  );
};

export default TabsUniversal;

import {dynamic} from 'umi';
import Loading from "./LoadingCp/h5";
import {useMemo, memo, FC} from 'react';

export type componentsType = 'media' | 'base' | 'visible' | 'shop' | 'func';

const DynamicFunc = (type: any, componentsType: componentsType) =>
  dynamic({
    loader: async function () {
      let Component: FC<{ id: string }>;
      if (componentsType === 'base') {
        const {default: Graph} = await import(`@/components/RtDynamicDoc/components/BasicShop/BasicComponents/${type}`);
        Component = Graph;
      }
      return (props: DynamicType) => {
        const {config, id} = props;
        return <Component {...config} id={id}/>;
      };
    },
    loading: () => (
      <div style={{paddingTop: 10, textAlign: 'center'}}>
        <Loading/>
      </div>
    ),
  });

type DynamicType = {
  id: string;
  config: { [key: string]: any };
  type: any;
  componentsType: componentsType;
  category: componentsType;
};
const DynamicEngine = memo((props: DynamicType) => {
  const {type, config, category} = props;
  const Dynamic = useMemo(() => {
    return (DynamicFunc(type, category) as unknown) as FC<DynamicType>;
  }, [type, config]);

  return <Dynamic {...props} />;
});

export default DynamicEngine;

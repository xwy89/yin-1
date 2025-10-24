import {DefaultFooter} from '@ant-design/pro-layout';

const Footer: React.FC = () => {
  // const intl = useIntl();
  // const defaultMessage = intl.formatMessage({
  //   id: 'app.copyright.produced',
  //   defaultMessage: '北京东方国信',
  // });

  const currentYear = new Date().getFullYear();

  return (
    <DefaultFooter copyright={`${currentYear} 北京东方国信科技股份有限公司`}/>
  );
};

export default Footer;

import {Col, Form, Row} from "antd";

const RtFormItemLayout = {
  labelCol: {span: 8},
  wrapperCol: {span: 16}
}

const RtSearchFormCard = (
  props: any
) => {
  return (
    <Form form={props.form} name={props.name || "rtSearchForm"} style={props.style || {}}
          colon={true} {...(props.formItemLayout || RtFormItemLayout)} >
      <Row>
        <Col span={24}>
            <Row>
                {props.formItems.map((item: Element, index: number) =>
                 <Col span={props.span} key={index}>{item}</Col>)
                 }
            </Row>
            <Row>
                {
                     props.foldButShow == false ? 
                     <>
                        {props.formItems1.map((item: Element, index: number) =>
                          <Col span={props.span} key={index}>{item}</Col>)} 
                       {props.buttonItem ?
                          <Col span={props.buttonSpan ? props.buttonSpan : props.span}>{props.buttonItem}</Col> : null}
                     </>  : null
                }  
            </Row>
            {props.buttonRowItem ?
                <Row style={{width: '100%', textAlign: 'right', paddingBottom: 24}}>
                  <Col span={24}>{props.buttonRowItem}</Col>
                </Row> 
            : null}
        </Col>
      </Row>
    </Form>
  )
}

export
{
  RtSearchFormCard
}

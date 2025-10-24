import { Col, Form, Row } from "antd";

const RtFormItemLayout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 }
}

const RtSearchForm = (
  props: any
) => {

  return (
    <Form form={props.form} name={props.name || "rtSearchForm"} labelWrap={props.labelWrap ? props.labelWrap : false}
      colon={true} {...(props.formItemLayout || RtFormItemLayout)} >
      <Row>
        {props.formItems.map((item: Element, index: number) =>
          <Col span={props.span} key={index}>{item}</Col>)}

        {props.buttonItem ?
          <Col span={props.buttonSpan ? props.buttonSpan : props.span}>{props.buttonItem}</Col> : null}
        {props.children ? props.children : null}
      </Row>
    </Form>
  )
}

export {
  RtSearchForm
}

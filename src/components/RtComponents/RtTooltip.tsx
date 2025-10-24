import {Tooltip } from "antd";

const RtTooltip = (props: any ) => {
    const tip = (text: any) => (
        <div>
          <span style={{ color: '#000' }}>{text || ''}</span>
        </div>
      );
    return (
        <Tooltip placement="top" title={tip(props.text)} color={'#fff'}>
            {props.children}
           
        </Tooltip>
    )
}

export {
    RtTooltip
}
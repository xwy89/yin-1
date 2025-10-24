import React, { ReactChild, ReactNode, useEffect } from 'react';
import { Upload } from 'antd';

import './fileUpload.less';
interface PROPS_TYPE {
    [props: string]: any,
}
const FileUpload = (
    props: PROPS_TYPE
) => {
    const { ...restProps} = props;

    return (<>
        <Upload
            className="file-upload-component"
            {...restProps}
        >
            { props.children }
        </Upload>    
    </>)
}; 

export default FileUpload;
import React, { memo, useRef } from 'react';
import { UnControlled } from 'react-codemirror2';
require('codemirror/mode/javascript/javascript');

interface CodeProp {
    readOnly?: boolean;
    value?: any;
    onChange?: (value:any) => void;
}

const exampleJson = `[
    {
      "title": "这是一个案例",
      "desc": "趣谈前端-徐小夕",
      "link": "http://h5.dooring.cn"
    }
]`

const CodeEditor = (props:CodeProp) => {
    const { onChange, value, readOnly = false } = props;
    const valueRef = useRef(value || exampleJson);
    const handleCodeChange = (
        _editor: CodeMirror.Editor,
        _data: CodeMirror.EditorChange,
        value: string,
    ) => {
        valueRef.current = value;
    };

    const handleBlur = () => {
        onChange && onChange(valueRef.current)
    }

    return <UnControlled
        value={valueRef.current}
        options={{
            mode: 'javascript',
            theme: 'material',
            lineNumbers: true,
            readOnly,
        }}
        onChange={handleCodeChange}
        onBlur={handleBlur}
    />
}

export default memo(CodeEditor)

import React, {memo, useState, useRef} from 'react';
import {ILongTextConfig} from './schema';

const LongText = memo((props: ILongTextConfig) => {
  const {text, fontSize, color, indent, lineHeight, textAlign, bgColor, padding, radius} = props;
  const [isEditable, setEditable] = useState(false);
  const textRef = useRef<any>(null);
  const isEditorPage = window.location.pathname.indexOf('editor') > -1;
  const handleDoubleClick = () => {
    if (isEditorPage) {
      setEditable(true);
      setTimeout(() => {
        textRef.current.focus();
        textRef.current.value = text;
      }, 30)
    }
  }
  const handleSaveText = () => {
    window.handleTextUpdate(textRef.current.value)
    setEditable(false)
  }
  return (
    <div
      style={{
        color,
        textIndent: indent + 'px',
        fontSize,
        lineHeight,
        textAlign,
        textAlignLast: textAlign,
        backgroundColor: bgColor,
        padding,
        borderRadius: radius
      }}
      onDoubleClick={handleDoubleClick}
    >
      <span dangerouslySetInnerHTML = {{ __html: text.replace(/ /g, "&nbsp;") }}></span>
      {isEditable && <input ref={textRef} style={{
        border: 'none',
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        color: 'rgba(60,60,60,1)',
        textAlign: 'center'
      }} onBlur={handleSaveText}/>}
    </div>
  );
});
export default LongText;

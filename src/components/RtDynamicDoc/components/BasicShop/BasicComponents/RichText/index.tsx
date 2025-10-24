import React, { memo } from 'react';
import parse, {domToReact} from 'html-react-parser';
import Lazyload from 'react-lazyload';
import styles from './index.less';
import { IButtonConfig } from './schema';

const XButton = memo((props: IButtonConfig) => {
  const {
    cpName,
    borderColor,
    borderWidth,
    round,
    padding,
    bgColor,
    content
  } = props;

  const parseStrToReact = (content: string) => {
    const tagWhiteList = [
      'div', 'p', 'span', 'section', 'iframe', 'pre', 'article',
      'img', 'video',
      'a', 'b', 'br', 'em', 'small', 'del',
      'ul', 'li', 'ol', 'dl', 'dt', 'dd',
      'table', 'thead', 'tbody', 'tfoot', 'tr', 'td',
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6'
    ];

    const options = {
      replace: ({type, name, attribs, children}: any) => {
        if (type !== 'tag') {
          return
        }

        if (!tagWhiteList.includes(name)) {
          return (<span>{domToReact(children, options)}</span>)
        }

        if (attribs && attribs['data-lazy'] === 'img-lazy') {
          return (
            <Lazyload height={100} offset={10} overflow={true}>{domToReact(children)}</Lazyload>
          )
        }
      }
    };

    return parse(content, options)
  };

  const getContent = () => {
    let _content = content.replace(/<img([^>|]+)>/g, function (all, $1) {
      return `<div data-lazy="img-lazy"><img ${$1}></div>`
    });

    try {
      return <div>{parseStrToReact(_content)}</div>
    } catch (e) {
      return <div dangerouslySetInnerHTML={{__html: _content}}/>
    }
  };

  return <div
        className={styles.richTextWrap}
        style={{
          border: `${borderWidth}px solid ${borderColor}`,
          borderRadius: round + 'px',
          padding: padding + 'px',
          backgroundColor: bgColor,
          height: '100%'
        }}>
        {/* <div dangerouslySetInnerHTML = {{ __html: content }}></div> */}
        { getContent( )}
      </div>
})
export default XButton;

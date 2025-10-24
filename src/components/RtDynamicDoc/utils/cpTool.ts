import {history} from 'umi';

const isEditorPage = () => window.location.pathname.indexOf('editor') > -1

const cpClick = (type: string, content: string, showModalFn: Function) => {
  if (isEditorPage()) {
    return
  }
  if (type === 'link') {
    if (window.location.href.indexOf('preview') > -1) {
      if (content) {
        if (content.indexOf('http') > -1 || content.indexOf('.') > -1) {
          window.location.href = content.indexOf('http') > -1 ? content : `https://${content}`;
        } else {
          window.location.href = `/h5?tid=${content}`
        }
      }
      return
    }
    if (content.indexOf('http') > -1 || content.indexOf('.') > -1) {
      window.location.href = content.indexOf('http') > -1 ? content : `https://${content}`;
      return
    }
    content && history.push(`?tid=${content}`)
  } else if (type === 'modal') {
    showModalFn()
  } else if (type === 'code') {
    eval(content);
  } else if (type === 'phone') {
    window.location.href = 'tel://' + content;
  } else if (type === 'toTop') {
    (document.querySelector('#dooring_scroll_box') as any).scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }
}


export {
  isEditorPage,
  cpClick
}

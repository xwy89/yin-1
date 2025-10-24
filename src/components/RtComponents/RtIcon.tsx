import classnames from "classnames"

const RtIcon = (
  props: any
) => {
  const {type, title, ...others} = props;
  return (
    <i className={classnames('iconfont', type)} {...others} title={title}></i>
  )
}

export {RtIcon}

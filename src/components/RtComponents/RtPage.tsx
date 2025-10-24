/**
 * 🏆 Use Ant Design Table like a Pro! 更快 更好 更方便
 *
 * @param props
 */
import styles from './index.less';

const RtPage = (
  props: any
) => {
  return (
    <div className={styles.rtPage}>
      {props.headerItem ? props.headerItem : null}
      {props.searchForm && props.searchForm !== null ?
        <div className={styles.rtSearchBox}>
          {props.searchForm}
        </div>
        :""}

      <div className={styles.rtTableContainer}>
        <div className={styles.rtTableActions}>
          {props.actions}
        </div>
        <div className={styles.rtTableBox}>
          {props.tableItem}
        </div>
      </div>
    </div>
  );
};

export {RtPage}

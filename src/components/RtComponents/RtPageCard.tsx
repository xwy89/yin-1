/**
 * 🏆 Use Ant Design Table like a Pro! 更快 更好 更方便
 *
 * @param props
 */
// import styles from "./pageCard.less"

// const RtPageCard = (
//   props: any
// ) => {
//   return (
//     <div className={styles.rtPage}>
//       {
//         <div className={styles.rtTableActions}>
//           {props.actions}
//         </div>
//       }
//       {props.searchForm ?
//         <div className={styles.rtSearchBox}>
//           {props.searchForm}
//         </div> : null
//       }
//       {props.tableItem ?
//         <div className={props.cardMode == '1' ? styles.rtTableContainer : styles.rtTableContainerCard}>
//           <div className={styles.rtTableBox}>
//             {props.tableItem}
//           </div>
//         </div> : null}
//     </div>
//   );
// };

// export {RtPageCard}

/**
 * 🏆 Use Ant Design Table like a Pro! 更快 更好 更方便
 *
 * @param props
 */
import { useState } from 'react';
import { Tag } from "antd"
import styles from './index.less';

const RtPageCard = (
  props: any
) => {
  const [showSearch, setShowSearch] = useState(false);
  return (
    <div className={styles.rtPageForUi}>
      <div className={styles.rtTableContainer}>
        <div className={styles.rtTableActions1}>
          <div className={styles.textPromptClass}>{props.textPrompt ? props.textPrompt : null}</div>
          <div onClick={() => { setShowSearch(!showSearch) }} className={styles.searchIcon}></div>
          {props.actions}
        </div>
      </div>
      <div style={{ display: showSearch ? 'none' : '', marginTop: '20px', width: '100%', overflowX: 'auto'}}>
        {props.chooseListItem ?
          <div>
            {
              Object.keys(props.chooseListItem).map((item: any, i: any) => (
                props.chooseListItem[item] != null && props.chooseListItem[item].value != null && props.chooseListItem[item].value !='' ? <Tag key={i} closable={props.chooseListItem[item].closable } onClose={props.chooseListItem[item].del} style={{marginBottom: '5px'}}><span style={{ padding: '5px' }}>{props.chooseListItem[item].label}</span></Tag> : ''
              ))
            }

          </div>
          : null}
      </div>
      <div className={styles.rtTableBox} style={{ display: showSearch ? '' : 'none' }}>
        {props.searchForm}
      </div>
        {/* {props.tableItem} */}
        {props.tableItem ?
          <div style={{ display: 'flex', width: '100%' }}>
              {props.left &&
                 <div className={styles["rtTableBox-left"]}>
                   {props.left}
                 </div>
              }
              {
                props.left  ?
                <div className={props.cardMode == '1' ? styles.rtTableContainer1 : styles.rtTableContainerCard1} style={{width: 'calc(100% - 310px)'}}>
                  <div className={styles.rtTableBox1}>
                     {props.tableItem}
                  </div>
               </div> 
               :
               <div className={props.cardMode == '1' ? styles.rtTableContainer1 : styles.rtTableContainerCard1} style={{flex: '1'}}>
                  <div className={styles.rtTableBox1}>
                     {props.tableItem}
                  </div>
               </div> 

              }
              {/* <div className={props.cardMode == '1' ? styles.rtTableContainer1 : styles.rtTableContainerCard1}>
                  <div className={styles.rtTableBox1}>
                     {props.tableItem}
                  </div>
               </div>  */}
          </div>
         
         : null}
    </div >
  );
};

export { RtPageCard }


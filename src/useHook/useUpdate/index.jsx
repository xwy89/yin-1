import { useState } from  'react'
 
/*
 * @Author: zhouhe
 * @Date: 2022-11-07
 * @Description: 强制更新页面hook，类似与forceUpdate
 * 
 * @params: {
 *  
 * }
] */


const useUpdate = () => {

    const [, setFlag] = useState();
    const update = () => {
        setFlag(Date.now())
    };

    return update;
}

export default useUpdate

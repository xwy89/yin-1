 import { useEffect, useState } from 'react';

/*
 * @Author: zhouhe
 * @Date: 2022-12-10
 * @Description: 下拉类接口数据获取处理
 * 
 * @params: {
 *  interfaceApi:    //要调用的接口，格式： (params) => api(params) ，其中api要求为基于promise的接口  
 *  isFirstTrigger： //是否加载即触发, 默认是
 * }
] */

const useDropSelect = (
    interfaceApi: (arg0?:any) => any, 
    isFirstTrigger?: boolean  //是否加载即触发, 默认是
) => {
    const [ data, setData ] = useState<any[]>([]);
    const [ params, setParams ]= useState<any>(null);   

    useEffect(()=>{
        if(isFirstTrigger !== false && interfaceApi){
            //获取数据
            interfaceApi(params).then((res)=>{
                setData(res);
            }).catch(e=>{
                setData([]);
            })
        } else {
            setData([]);
        }
    }, [isFirstTrigger, JSON.stringify(params)]);

    return [ data, setParams ];
}

export default useDropSelect;
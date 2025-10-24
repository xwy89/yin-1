import React, { useState, useEffect, useRef } from "react";
import { Select, Input, Popover, message, Form  } from "antd";
import type { MenuProps } from 'antd';
import styles from "./index.less"
import classNames from "classnames";
import { FilterOutlined } from '@ant-design/icons'
import {
    RtTooltip
  } from "@/components/RtComponents";
import  useDropSelect from '@/useHook/useDropSelect';
import { getSigningPlanList } from "@/services/singingManagementNew/signingPlan"
import { selectSignPlanResultOption, selectSignPlanResultFinishedOption } from '@/services/singingManagementNew/dropSelect';

import { history } from "umi";

const queryManagerContain: React.FC = (props) => {
    const [form] = Form.useForm()
    //  mode ：  1签约中， 2合同审核待办 3合同审核已办 4完成
    // const [projectList, setProjectList] = useState([])
    const [initData, setData] = useState([])
    const [listOrder, setListOrder] = useState(0)
    const [planName, setPlanName] = useState("")
    const [signTypeStr, setSignTypeStr] = useState("")
    const [communityBuildingNo, setCommunityBuildingNo] = useState("")

    const [communityBuildingNoList, setCommunityBuildingNoList] = useState([])

    // 签约中
    // const communityBuildingNoList1 = useDropSelect((params) => selectSignPlanResultOption({communityBuildingFlag: '1', planStatusFlag: '3'}), true )[0]
    // 合同审核待办
    // const communityBuildingNoList2 = useDropSelect((params) => selectSignPlanResultFinishedOption({communityBuildingFlag: '1', planStatusFlag: '4', approveStatusFlag: '1'}), true )[0]
    // // 合同审核已办
    // const communityBuildingNoList3 = useDropSelect((params) => selectSignPlanResultFinishedOption({communityBuildingFlag: '1', planStatusFlag: '4', approveStatusFlag: '2'}), true )[0]
    // // 已完成
    // const communityBuildingNoList4 = useDropSelect((params) => selectSignPlanResultFinishedOption({communityBuildingFlag: '1', planStatusFlag: '5', approveStatusFlag: '3'}), true )[0]
    const handleQueryChange = (val: number, id: any) => {
        setListOrder(val)
        props.passParamsSon(id)
    }
    // useEffect(()=> {
    //     fetchData()
    // }, [])
    const fetchData = () => {
        let params = {
            findAll: true,
            tabType: props.mode == '1' ? 'qyz' : (props.mode == '2' || props.mode == '3') ? 'htsh' : props.mode == '4' ? 'qyywc' : null,
            planName: planName,
            signTypeStr: signTypeStr == '-1' ? '' : signTypeStr ,
            communityBuildingNo,
            pageSize: 10,
            pageNumber: 1,
            approveStatusStr: props.mode == '2' ? '3' : props.mode == '3' ? '1,2' : ''
        }
        getSigningPlanList(params, (data: any) => { 
          if (!data) {
            message.error(data.msg)
            return;
          }
          let itemData = data.rows;
          props.passParamsSon(itemData.length >= 1 ? itemData[0].planId : '')
          setData(itemData);
        }, () => {
        })
      };

    const onClick: MenuProps['onClick'] = ({ key }) => {
        console.log(key, 222222222222);
        
      };
    const handleCommunity = (val: string) => {
        console.log(val,123);
        
        setCommunityBuildingNo(val)
    }

    const handleClick = (val: string) => {
        setSignTypeStr(val)
    }

    useEffect(() => {
        if (props.mode == '1') {
            selectSignPlanResultOption({communityBuildingFlag: '1', planStatusFlag: '3'}).then((res: any) => {
                setCommunityBuildingNo(res.length > 0 ? res[0].communityBuildingNo : '')
                form.setFieldValue('communityBuildingNo', res.length > 0 ? res[0].communityBuildingNo : '')
                setCommunityBuildingNoList(res)
            }).catch((e: any) => {
                message.error(e)
            })
        } else if (props.mode == '2') {
            selectSignPlanResultFinishedOption({communityBuildingFlag: '1', planStatusFlag: '4', approveStatusFlag: '1'}).then((res: any) => {
                setCommunityBuildingNo(res.length > 0 ? res[0].communityBuildingNo : '')
                form.setFieldValue('communityBuildingNo', res.length > 0 ? res[0].communityBuildingNo : '')
                setCommunityBuildingNoList(res)
            }).catch((e: any)  => {
                message.error(e)
            })
        } else if (props.mode == '3') {
            selectSignPlanResultFinishedOption({communityBuildingFlag: '1', planStatusFlag: '4', approveStatusFlag: '2'}).then((res: any) => {
                setCommunityBuildingNo(res.length > 0 ? res[0].communityBuildingNo : '')
                form.setFieldValue('communityBuildingNo', res.length > 0 ? res[0].communityBuildingNo : '')
                setCommunityBuildingNoList(res)
            }).catch((e: any)  => {
                message.error(e)
            })
        } else if (props.mode == '4') {
            selectSignPlanResultFinishedOption({communityBuildingFlag: '1', planStatusFlag: '5', approveStatusFlag: '3'}).then((res: any) => {
                setCommunityBuildingNo(res.length > 0 ? res[0].communityBuildingNo : '')
                form.setFieldValue('communityBuildingNo', res.length > 0 ? res[0].communityBuildingNo : '')
                setCommunityBuildingNoList(res)
            }).catch((e: any)  => {
                message.error(e)
            })
        }
      }, []);


    useEffect(() => {
        communityBuildingNo && fetchData()
      }, [planName, signTypeStr, communityBuildingNo, props.modeType]);

    const handleChangeQuery = (e: any) => {
        setPlanName(e.target.value)
    }

    const handleJumpDetail = (item) => {
        history.push({
            pathname: '/signPlan/Detail',
            query: {
              id: item.planId,
              isHasBig: item.relationContract == '1' ? true : false
            }
          })
    }


    let content = 
      <div className={styles.popverMain}>
        <div className={styles.popverbox}>
            <div className={styles.popverTit}>
                合同类型
            </div>
            <div className={styles.popverContain}>
                <span className={signTypeStr == '-1' ? classNames(styles['popverBlock'], styles['popverBlockActive']) : classNames(styles['popverBlock'])} onClick={() => handleClick('-1')}>全部</span>    
                <span className={signTypeStr == '01-01' ? classNames(styles['popverBlock'], styles['popverBlockActive']) : classNames(styles['popverBlock'])} onClick={() => handleClick('01-01')}>公租-散租</span>   
                <span className={signTypeStr == '01-03' ? classNames(styles['popverBlock'], styles['popverBlockActive']) : classNames(styles['popverBlock'])} onClick={() => handleClick('01-03')}>公租-趸租管理协议</span> 
                <span className={signTypeStr == '07-01' ? classNames(styles['popverBlock'], styles['popverBlockActive']) : classNames(styles['popverBlock'])} onClick={() => handleClick('07-01')}>保租-散租</span>   
                <span className={signTypeStr == '07-03' ? classNames(styles['popverBlock'], styles['popverBlockActive']) : classNames(styles['popverBlock'])} onClick={() => handleClick('07-03')}>保租-趸租管理协议</span>   
            </div>
        </div>
        <div className={styles.popverbox}>
            <div className={styles.popverTit}>
                小区
            </div>
            <div className={styles.popverContain}>
                <Form form={form}>
                   <Form.Item name="communityBuildingNo" label="">
                   <Select
                      onChange={handleCommunity}
                      className={styles.selectStyle}
                      options={communityBuildingNoList}
                      fieldNames={{ label: 'communityBuildingName', value: 'communityBuildingNo' }}
                      placeholder="关键字搜索"
                      showSearch
                      allowClear
                      filterOption={(input, option: any) => (option.communityBuildingName).toLowerCase().includes(input.toLowerCase())}
                     /> 
                    </Form.Item >

                </Form>
               
            </div>
        </div>
      </div>

    return (
    <div className={styles.queryContain}>
        <div className={styles.queryHead}>
              <Input placeholder="按签约计划名称搜索" onChange={(e: any) => handleChangeQuery(e)}  className={styles.selectStyle} />
              <Popover content={content} placement="rightTop" trigger='click' overlayClassName='popoverStyle' getPopupContainer={ (triggerNode: HTMLElement) => triggerNode.parentNode } >
                {/* <FilterOutlined /> */}
                <div className={styles.filterIcon}></div>
              </Popover>
        </div>
        {
            props.mode == '1' ?
            initData.map((item: any, index: number) => {
                return (
                    <div key={index} className={listOrder == index ? classNames(styles['queryList'], styles['activeQueryList']) : classNames(styles['queryList'], styles['defaultQueryList'])}  onClick={() => handleQueryChange(index, item.planId)} >
                        <div className={styles.listHead}>
                            {/* {item.planName} */}
                            <div className={styles.titPic}></div>
                            <div className={styles.titCon}>
                              <RtTooltip text={item.planName}>{item.planName}</RtTooltip>
                            </div>
                            <div className={styles.jumpDetailStyle} onClick={() => handleJumpDetail(item)}>
                                <span></span>
                            </div>
                        </div>
                        <div className={styles.listInfo}>
                            <span className={styles.cardTypeContain}>{item.signPlanType}</span>
                            <span className={styles.cardTypeContain}>{item.checkRoomStatusName}</span>
                            <span className={styles.cardTypeContain}>{item.signModeName}</span>
                        </div>
                        <div className={styles.listNum}>
                            <div>
                                <span className={styles.listNumName}>已签约</span>
                                 <span style={{color: '#1B9869'}}>{item.alreadySignNum}</span></div>
                            <div>
                                <span className={styles.listNumName}>待签约</span>
                                <span style={{color: '#FA8C16'}}>{item.expectSignNum}</span>
                                 </div>
                            <div>
                                <span className={styles.listNumName}>总数</span>
                                <span style={{color: '#122C4B'}}>{item.houseNum}</span>
                                 </div>
                        </div>
                    </div>
                )
            })
            : props.mode == '2' ?
            initData.map((item: any, index: number) => {
                return (
                    <div key={index} className={listOrder == index ? classNames(styles['queryList'], styles['activeQueryList']) : classNames(styles['queryList'], styles['defaultQueryList'])}  onClick={() => handleQueryChange(index, item.planId)} >
                        <div className={styles.listHead}>
                            <div className={styles.titPic}></div>
                            <div className={styles.titCon}>
                              <RtTooltip text={item.planName}>{item.planName}</RtTooltip>
                            </div>
                            <div className={styles.jumpDetailStyle} onClick={() => handleJumpDetail(item)}>
                                <span></span>
                            </div>
                        </div>
                        <div className={styles.listInfo}>
                            <span className={styles.cardTypeContain}>{item.signPlanType}</span>
                            <span className={styles.cardTypeContain}>{item.signModeName}</span>
                        </div>
                        <div className={styles.listNum}>
                            <div className={styles.listNumName}>待办数量 <span style={{color: '#1b9869'}}>{item.contractAuditExpectNum}</span></div>
                            <div>
                                <span className={styles.listNumName}>总数</span>
                                <span style={{color: '#122C4B'}}>{item.houseNum}</span>
                                 </div>
                        </div>
                    </div>
                )
            })
            : props.mode == '3' ?
            initData.map((item: any, index: number) => {
                return (
                    <div key={index} className={listOrder == index ? classNames(styles['queryList'], styles['activeQueryList']) : classNames(styles['queryList'], styles['defaultQueryList'])}  onClick={() => handleQueryChange(index, item.planId)} >
                        <div className={styles.listHead}>
                        <div className={styles.titPic}></div>
                            <div className={styles.titCon}>
                              <RtTooltip text={item.planName}>{item.planName}</RtTooltip>
                            </div>
                            <div className={styles.jumpDetailStyle} onClick={() => handleJumpDetail(item)}>
                                <span></span>
                            </div>
                        </div>
                        <div className={styles.listInfo}>
                            <span className={styles.cardTypeContain}>{item.signPlanType}</span>
                            <span className={styles.cardTypeContain}>{item.signModeName}</span>
                        </div>
                        <div className={styles.listNum}>
                            <div className={styles.listNumName}>已办数量 <span style={{color: '#1b9869'}}>{item.contractAuditAlreadyNum}</span></div>
                            <div>
                                <span className={styles.listNumName}>总数</span>
                                <span style={{color: '#122C4B'}}>{item.houseNum}</span>
                                 </div>
                        </div>
                    </div>
                )
            })
            : props.mode == '4' ?
            initData.map((item: any, index: number) => {
                return (
                    <div key={index} className={listOrder == index ? classNames(styles['queryList'], styles['activeQueryList']) : classNames(styles['queryList'], styles['defaultQueryList'])}  onClick={() => handleQueryChange(index, item.planId)} >
                        <div className={styles.listHead}>
                        <div className={styles.titPic}></div>
                            <div className={styles.titCon}>
                              <RtTooltip text={item.planName}>{item.planName}</RtTooltip>
                            </div>
                            <div className={styles.jumpDetailStyle} onClick={() => handleJumpDetail(item)}>
                                <span></span>
                            </div>
                        </div>
                        <div className={styles.listInfo}>
                            <span className={styles.cardTypeContain}>{item.signPlanType}</span>
                            <span className={styles.cardTypeContain}>{item.checkRoomStatusName}</span>
                            <span className={styles.cardTypeContain}>{item.signModeName}</span>
                        </div>
                        <div className={styles.listNum}>
                            <div className={styles.listNumName}>
                                已签约 <span style={{color: '#1b9869'}}>{item.contractAuditPassNum}</span></div>
                            <div>
                                <span className={styles.listNumName}>总数</span>
                                <span style={{color: '#122C4B'}}>{item.houseNum}</span>
                            </div>
                        </div>
                    </div>
                )
            })
            : null
        }

    </div>)

}
export default queryManagerContain
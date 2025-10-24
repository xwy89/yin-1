import React, { useState } from 'react';
import { Button, Table } from 'antd';
import { deepClone } from '@/utils/utils';
import './index.less';

/*
 * @Author: zhouhe
 * @Date: 2022-11-04
 * @Description: 基础表格
 * @params: {
 *  columns: []     //表格列的配置描述，属性同antd
 *  data: []    //表格数据源，格式同antd
 *  pagination: {
 *      total: 0,       //总页数
 *      current: 1,     //当前页数
 *      pageSize： 10， //每页条数
 *
 *  }   //分页信息，不传或total为0时不展示分页
 * ifIndex: true,   //是否生成序号
 *
 * ...其他同antd
 *
 * }
] */
const BaseTable = (props) => {
    const { columns, data, pagination, ifIndex, ...others } = props;

    let tableCol = deepClone(columns);
    let page = pagination ? deepClone(pagination) : undefined;

    //设置默认值
    if (page) {
        page.total = page.total ? page.total : 0;
        page.current = page.current ? page.current : 1;
        page.pageSize = page.pageSize ? page.pageSize : 10;
    }

    if (ifIndex === false ? ifIndex : true) {
        const size = page ? page.pageSize * (page.current - 1) : 0;
        tableCol && tableCol.unshift({
            title: '序号',
            fixed: 'left',
            align: 'center',
            width: 80,
            render: (text, record, index) => {
                return index + size + 1;
            }
        })
    }
    if (props.nameFlag && props.nameFlag === "contractQuery") {

        tableCol && tableCol.unshift({
            title: '',
            fixed: 'left',
            width: 80,
            render: (text, record, index) => {
                const { contractStatus, pahseFive, isOverdue } = record
                // 01正常、02侯审期、03过渡期、04占用期、05欠费
                if (contractStatus === '5') {
                    if (isOverdue === "是") {
                        if (pahseFive === "02") {
                            return <div className='houqian'><div className='jh'>候欠</div></div>
                        } else if (pahseFive === "03") {
                            return <div className='duqian'><div className='jh'>渡欠</div></div>
                        } else if (pahseFive === "04") {
                            return <div className='zhanqian'><div className='jh'>占欠</div></div>
                        } else {
                            return <div className='qian' ><div className='dan'>欠</div></div>
                        }
                    } else {
                        if (pahseFive === "02") {
                            return <div className='hou' ><div className='dan'>候</div></div>
                        } else if (pahseFive === "03") {
                            return <div className='du' ><div className='dan'>渡</div></div>
                        } else if (pahseFive === "04") {
                            return <div className='zhan' ><div className='dan'>占</div></div>
                        }
                    }
                } else {
                    if (isOverdue === "是") {
                        return <div className='qian' ><div className='dan'>欠</div></div>
                    }
                }
            }
        })
    }
    // nameFlag
    return (
        <div className="base-table-compoment">
            <Table
                columns={tableCol}
                dataSource={data}
                // bordered={true}
                scroll={{ x: 'max-content' }}
                pagination={page ? {
                    position: ['bottomRight'],
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: total => `共计 ${total} 条数据`,
                    ...page
                } : false}
                {...others}
            />
            {/* <Pagination onChange={onChange} total={50} showSizeChanger={false} /> */}

        </div>
    );
};

export default BaseTable;

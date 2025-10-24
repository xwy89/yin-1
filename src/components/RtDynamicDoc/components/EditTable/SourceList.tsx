import React from 'react';
import { Table, Tag, Space, Modal } from 'antd';
import { useIntl } from 'umi';
import CodeEditor from './CodeEditor';

const originData:any = [];
for (let i = 0; i < 10; i++) {
originData.push({
    key: i.toString(),
    sourceId: `${i}`,
    field: 'source',
    name: `Dooring. ${i}`,
    type: 0,
    data: []
});
}

export default (props:any) => {
  const intl = useIntl();
  const columns = [
      {
        title: intl.formatMessage({id: 'dr.sourceId'}),
        dataIndex: 'sourceId',
        width: '15%',
      },
      {
        title: intl.formatMessage({id: 'dr.sourceField'}),
        dataIndex: 'field',
        width: '20%',
      },
      {
          title: intl.formatMessage({id: 'dr.sourceName'}),
          dataIndex: 'name',
          width: '25%',
      },
      {
          title: intl.formatMessage({id: 'dr.sourceType'}),
          key: 'type',
          dataIndex: 'type',
          render: (flag:boolean) => (
            <Tag color={flag ? 'geekblue' : 'green'}>
              { !flag ? intl.formatMessage({id: 'dr.static'}) : intl.formatMessage({id: 'dr.dynamic'}) }
            </Tag>
          ),
        },
        {
          title: intl.formatMessage({id: 'dr.sourceData'}),
          key: 'data',
          dataIndex: 'data',
          render: (data:any) => (
              <a onClick={() => handleReview(data)}>{intl.formatMessage({id: 'dr.view'})}</a>
          ),
        },
        {
          title: intl.formatMessage({id: 'dr.operate'}),
          key: 'action',
          render: (text:string, record:any) => (
            <Space size="middle">
              <a onClick={() => handleEdit(record)}>{intl.formatMessage({id: 'dr.edit'})}</a>
              <a onClick={() => handleDel(record.sourceId)}>{intl.formatMessage({id: 'dr.del'})}</a>
            </Space>
          ),
        },
  ];
    const {
        data,
        onEditData,
        onRowDel
    } = props;
    const handleEdit = (row:any) => {
        onEditData && onEditData(row)
    }
    const handleDel = (id:string) => {
        onRowDel && onRowDel(id)
    }
    const handleReview = (data:any) => {
        Modal.info({
           title: intl.formatMessage({id: 'dr.preview'}),
           content: <CodeEditor value={data} readOnly />,
           okText: intl.formatMessage({id: 'dr.cancel'}),
           width: 600
        })
    }

    return <Table columns={columns} dataSource={data} pagination={{ pageSize: 5 }} rowKey="sourceId" />
}

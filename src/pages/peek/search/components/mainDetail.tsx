import React, { useImperativeHandle, useMemo, useRef, forwardRef, useState } from 'react';
import { Table, Space, Button, Drawer, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';

interface DataType {
  [key: string]: any;
}

interface TableDataType {
  key: string;
  [key: string]: any;
}

const PivotTableComponent: React.FC<{ tableData: DataType[]; ref: any }> = forwardRef(
  ({ tableData }, ref) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [pivotConfig, setPivotConfig] = useState({
      rows: [],
      cols: [],
      vals: [],
      filters: {},
    });
    const [tableColumns, setTableColumns] = useState<ColumnsType<TableDataType>>([]);
    const [tableDataState, setTableDataState] = useState<TableDataType[]>([]);
    const columns1: ColumnsType<TableDataType> = [
      {
        title: '行标签',
        dataIndex: 'a',
        fixed: 'left',
        width: 150, // 设置列宽
      },
      {
        title: '求和项:新增用户数',
        dataIndex: 'b',
        width: 150, // 设置列宽
      },
      {
        title: '求和项:失效用户数',
        dataIndex: 'c',
        width: 150, // 设置列宽
      },
      {
        title: '求和项:净增用户数',
        dataIndex: 'd',
        width: 150, // 设置列宽
      },
    ];

    const dataSource = [
      { key: '2', a: '长春网格1', b: 101, c: 10, d: 91 },
      { key: '3', a: '长春网格10', b: 110, c: 28, d: 82 },
      { key: '4', a: '长春网格11', b: 111, c: 30, d: 81 },
      { key: '5', a: '长春网格12', b: 112, c: 32, d: 80 },
      { key: '6', a: '长春网格13', b: 113, c: 34, d: 79 },
      { key: '7', a: '长春网格14', b: 114, c: 36, d: 78 },
      { key: '8', a: '长春网格15', b: 115, c: 38, d: 77 },
      { key: '9', a: '长春网格16', b: 116, c: 40, d: 76 },
      { key: '10', a: '长春网格17', b: 117, c: 42, d: 75 },
      { key: '11', a: '长春网格18', b: 118, c: 44, d: 74 },
      { key: '12', a: '长春网格19', b: 119, c: 46, d: 73 },
      { key: '13', a: '长春网格2', b: 102, c: 12, d: 90 },
      { key: '14', a: '长春网格20', b: 120, c: 48, d: 72 },
      { key: '15', a: '长春网格21', b: 121, c: 50, d: 71 },
      { key: '16', a: '长春网格3', b: 103, c: 14, d: 89 },
      { key: '17', a: '长春网格4', b: 104, c: 16, d: 88 },
      { key: '18', a: '长春网格5', b: 105, c: 18, d: 87 },
      { key: '19', a: '长春网格6', b: 106, c: 20, d: 86 },
      { key: '20', a: '长春网格7', b: 107, c: 22, d: 85 },
      { key: '21', a: '长春网格8', b: 108, c: 24, d: 84 },
      { key: '22', a: '长春网格9', b: 109, c: 26, d: 83 },
      { key: '23', a: '总计', b: '2331', c: '630', d: '1701' },
    ];
    const open = (id) => {
      setIsModalOpen(true);
    };

    const handleCancel = () => {
      setIsModalOpen(false);
    };

    useImperativeHandle(ref, () => ({
      open,
    }));
    const fixedFieldData = useMemo(
      () => [
        { key: '区域名称', value: '区域名称' },
        { key: '区县名称', value: '区县名称' },
        { key: '网格名称', value: '网格名称' },
        { key: '新增用户数', value: '新增用户数' },
        { key: '失效用户数', value: '失效用户数' },
        { key: '净增用户数', value: '净增用户数' },
      ],
      [],
    );
    const data = useMemo(() => {
      if (!tableData || !Array.isArray(tableData)) {
        return [
          { 字段1: 'a', 字段2: '1', 字段5: 10 },
          { 字段1: 'b', 字段2: '2', 字段5: 10 },
          { 字段1: 'c', 字段2: '3', 字段5: 20 },
          { 字段1: 'd', 字段2: '4', 字段5: 10 },
          { 字段1: 'e', 字段2: '1', 字段5: 10 },
          { 字段1: 'a', 字段2: '4', 字段5: 10 },
          { 字段1: 'b', 字段2: '4', 字段5: 10 },
          { 字段1: 'd', 字段2: '2', 字段5: 10 },
        ];
      }

      const filteredData = tableData.slice(1); // 从索引1开始截取，移除第一行

      return filteredData.map((item) => {
        const { key, ...rest } = item;
        return rest;
      });
    }, [tableData]);
    const fieldData = useMemo(() => {
      if (!data || data.length === 0) return [];

      const firstRow = data[0];
      return Object.keys(firstRow).map((key) => ({
        key,
        value: firstRow[key],
      }));
    }, [data]);
    const toggleConfig = (configType: keyof typeof pivotConfig, field: string) => {
      setPivotConfig((prevConfig) => {
        const newConfig = { ...prevConfig };
        if (configType === 'filters') {
          newConfig.filters[field] = !newConfig.filters[field];
        } else {
          if (newConfig[configType].includes(field)) {
            newConfig[configType] = newConfig[configType].filter((f) => f !== field);
          } else {
            newConfig[configType].push(field);
          }
        }
        return newConfig;
      });
    };

    const applyConfig = () => {
      setShow(true);
    };

    const generatePivotTable = () => {
      const { rows, cols, vals, filters } = pivotConfig;

      const filteredData = data.filter((item) => {
        return Object.entries(filters).every(([field, isActive]) => {
          return !isActive || item[field] !== undefined;
        });
      });

      const pivotData: any = {};

      filteredData.forEach((item) => {
        let rowKey = rows.map((row) => item[row]).join('-');
        let colKey = cols.map((col) => item[col]).join('-');

        if (!pivotData[rowKey]) {
          pivotData[rowKey] = {};
        }

        if (!pivotData[rowKey][colKey]) {
          pivotData[rowKey][colKey] = {};
        }

        vals.forEach((val) => {
          if (!pivotData[rowKey][colKey][val]) {
            pivotData[rowKey][colKey][val] = [];
          }
          pivotData[rowKey][colKey][val].push(Number(item[val]));
        });
      });

      const aggregatedData = Object.keys(pivotData).reduce((acc, rowKey) => {
        acc[rowKey] = Object.keys(pivotData[rowKey]).reduce((rowAcc, colKey) => {
          rowAcc[colKey] = vals.reduce((valAcc, val) => {
            const values = pivotData[rowKey][colKey][val];
            switch (pivotConfig[val]) {
              case 'sum':
                valAcc[val] = values.reduce((sum, v) => sum + v, 0);
                break;
              case 'count':
                valAcc[val] = values.length;
                break;
              case 'avg':
                valAcc[val] =
                  values.length > 0 ? values.reduce((sum, v) => sum + v, 0) / values.length : 0;
                break;
            }
            return valAcc;
          }, {});
          return rowAcc;
        }, {});
        return acc;
      }, {});

      const firstRowKey = Object.keys(aggregatedData)[0];
      const colKeys = firstRowKey ? Object.keys(aggregatedData[firstRowKey]) : [];

      const columns: ColumnsType<TableDataType> = [
        {
          title: rows.join('-') || '行',
          dataIndex: 'rowLabel',
          key: 'rowLabel',
          fixed: 'left',
          width: 150, // 设置列宽
        },
        ...colKeys.map((colKey) => ({
          title: colKey,
          dataIndex: colKey,
          key: colKey,
          width: 150, // 设置列宽
        })),
        {
          title: '总计',
          dataIndex: 'total',
          key: 'total',
          fixed: 'right',
          width: 150, // 设置列宽
        },
      ];

      const tableDataResult: TableDataType[] = Object.keys(aggregatedData).map((rowKey, index) => {
        const row: TableDataType = { key: `row-${index}`, rowLabel: rowKey };
        let rowTotal = 0;

        colKeys.forEach((colKey) => {
          const colValue = vals.reduce((acc, val) => {
            return acc + (aggregatedData[rowKey][colKey]?.[val] || 0);
          }, 0);
          row[colKey] = colValue;
          rowTotal += colValue;
        });

        row['total'] = rowTotal;
        return row;
      });

      if (tableDataResult.length > 0) {
        const totalRow: TableDataType = { key: 'total-row', rowLabel: '总计' };
        let grandTotal = 0;

        colKeys.forEach((colKey) => {
          const colTotal = tableDataResult.reduce((sum, row) => {
            return sum + (row[colKey] || 0);
          }, 0);
          totalRow[colKey] = colTotal;
          grandTotal += colTotal;
        });

        totalRow['total'] = grandTotal;
        tableDataResult.push(totalRow);
      }

      setTableColumns(columns);
      setTableDataState(tableDataResult);
    };

    const fields = Object.keys(data[0]);
    const [show, setShow] = useState(false);
    return (
      <Drawer
        width={'80%'}
        title="透视图"
        open={isModalOpen}
        footer={null}
        onClose={handleCancel}
        destroyOnClose={true}
      >
        <div style={{ width: '100%', display: 'flex' }}>
          {/* 左侧：结果列表 */}
          <div
            style={{ width: '60%', height: '100%', borderRight: '1px solid #ddd', padding: '16px' }}
          >
            {show ? (
              <Table
                columns={columns1}
                dataSource={dataSource}
                pagination={false}
                rowKey={(record) => record.key}
                bordered
                scroll={{ x: 'max-content' }}
                size="small"
                style={{ height: '100%', overflowY: 'auto' }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid #ddd',
                  backgroundColor: '#f5f5f5', // 背景色
                  borderRadius: '4px', // 圆角
                }}
              >
                请配置字段并点击"查询"
              </div>
            )}
          </div>
          {/* 右侧：勾选列表 */}
          <div style={{ width: '40%', padding: '16px' }}>
            <Space direction="vertical" style={{ width: '100%', height: '100%' }}>
              {/* 查询按钮放在右上方 */}
              <Button onClick={applyConfig} style={{ alignSelf: 'flex-end', marginBottom: '16px' }}>
                查询
              </Button>

              <div
                style={{
                  overflowX: 'auto',
                  flex: 1,
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  padding: '16px',
                }}
              >
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    tableLayout: 'fixed',
                    fontSize: '14px', // 调整字体大小
                    color: '#333', // 文字颜色
                  }}
                >
                  <thead>
                    <tr>
                      <th
                        style={{
                          width: '20%',
                          border: '1px solid #ddd',
                          padding: '8px',
                          backgroundColor: '#f0f0f0', // 表头背景色
                          textAlign: 'center', // 文字居中
                          fontWeight: 'bold', // 加粗
                        }}
                      >
                        字段
                      </th>
                      <th
                        style={{
                          width: '15%',
                          border: '1px solid #ddd',
                          padding: '8px',
                          backgroundColor: '#f0f0f0',
                          textAlign: 'center',
                        }}
                      >
                        行
                      </th>
                      <th
                        style={{
                          width: '15%',
                          border: '1px solid #ddd',
                          padding: '8px',
                          backgroundColor: '#f0f0f0',
                          textAlign: 'center',
                        }}
                      >
                        列
                      </th>
                      <th
                        style={{
                          width: '15%',
                          border: '1px solid #ddd',
                          padding: '8px',
                          backgroundColor: '#f0f0f0',
                          textAlign: 'center',
                        }}
                      >
                        筛选
                      </th>
                      <th
                        style={{
                          width: '25%',
                          border: '1px solid #ddd',
                          padding: '8px',
                          backgroundColor: '#f0f0f0',
                          textAlign: 'center',
                        }}
                      >
                        值
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {fixedFieldData.map((field) => (
                      <tr key={field}>
                        <td
                          style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}
                        >
                          {field.value} {/* 显示第一行数据的值 */}
                        </td>
                        <td
                          style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}
                        >
                          <input
                            type="checkbox"
                            onChange={() => toggleConfig('rows', field)}
                            style={{ transform: 'scale(1.2)' }}
                          />
                        </td>
                        <td
                          style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}
                        >
                          <input
                            type="checkbox"
                            onChange={() => toggleConfig('cols', field)}
                            style={{ transform: 'scale(1.2)' }}
                          />
                        </td>
                        <td
                          style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}
                        >
                          <input
                            type="checkbox"
                            onChange={() => toggleConfig('filters', field)}
                            style={{ transform: 'scale(1.2)' }}
                          />
                        </td>
                        <td
                          style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <input
                              type="checkbox"
                              onChange={() => toggleConfig('vals', field)}
                              style={{ transform: 'scale(1.2)' }}
                            />
                            <select
                              style={{
                                flex: 1,
                                padding: '4px',
                                fontSize: '14px',
                                color: '#333',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                              }}
                            >
                              <option value="sum">求和</option>
                              <option value="count">计数</option>
                              <option value="avg">平均值</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Space>
          </div>
        </div>
      </Drawer>
    );
  },
);

export default PivotTableComponent;

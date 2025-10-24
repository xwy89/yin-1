import React, { useState, useRef } from 'react';
import { Table, Input, Button, Spin, Modal, Checkbox, Select } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import './index.less';
import MainDetail from './components/mainDetail';
import SearchColumn from './components/searchColumn';
interface DataType {
  key: string;
  [key: string]: string | number;
}

// 生成列名 A-T
const columnsData = Array.from({ length: 20 }, (_, i) => String.fromCharCode(65 + i));

// 生成默认数据（30行空数据）
const generateDefaultData = () => {
  return Array.from({ length: 30 }, (_, index) => {
    const rowData: DataType = { key: index.toString() };
    columnsData.forEach((col) => {
      rowData[col.toLowerCase()] = '';
    });
    return rowData;
  });
};

// 设置第一行默认值
const defaultData = generateDefaultData();

const EditableCell: React.FC<{
  value: string | number;
  onChange: (value: string) => void;
  onBlur?: (value: string) => void;
  columnName: string;
  showFilterButton: boolean;
  onFilterButtonClick?: () => void;
}> = ({ value, onChange, onBlur, columnName, showFilterButton, onFilterButtonClick }) => {
  // 只有当输入框有值且showFilterButton为true时才显示筛选按钮
  const shouldShowFilterButton =
    showFilterButton && value !== '' && value !== undefined && value !== null;

  return (
    <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={(e) => onBlur && onBlur(e.target.value)}
        style={{ width: '100%', border: 'none', textAlign: 'center' }}
      />
      {shouldShowFilterButton && (
        <Button
          type="link"
          icon={<FilterOutlined />}
          onClick={onFilterButtonClick}
          style={{ padding: 0, marginLeft: 4 }}
        />
      )}
    </div>
  );
};

const TableComponent: React.FC = () => {
  // 模拟查询后的数据（根据图片生成）
  const mockData: DataType[] = [
    { key: '1', a: '区域名称', b: '区县名称', c: '网格名称', d: '新增用户数' },
    { key: '2', a: '延边', b: '延吉市', c: '延边网格1', d: 140 },
    { key: '3', a: '延边', b: '延吉市', c: '延边网格2', d: 141 },
    { key: '4', a: '延边', b: '延吉市', c: '延边网格3', d: 142 },
    { key: '5', a: '延边', b: '敦化市', c: '延边网格4', d: 143 },
    { key: '6', a: '延边', b: '敦化市', c: '延边网格5', d: 144 },
    { key: '7', a: '延边', b: '敦化市', c: '延边网格6', d: 145 },
    { key: '8', a: '延边', b: '敦化市', c: '延边网格7', d: 146 },
    { key: '9', a: '延边', b: '汪清县', c: '延边网格8', d: 147 },
    { key: '10', a: '延边', b: '汪清县', c: '延边网格9', d: 148 },
    { key: '11', a: '延边', b: '汪清县', c: '延边网格10', d: 149 },
    { key: '12', a: '延边', b: '和龙市', c: '延边网格11', d: 150 },
    { key: '13', a: '延边', b: '和龙市', c: '延边网格12', d: 151 },
    { key: '14', a: '延边', b: '和龙市', c: '延边网格13', d: 152 },
    { key: '15', a: '延边', b: '安图县', c: '延边网格14', d: 153 },
    { key: '16', a: '延边', b: '安图县', c: '延边网格15', d: 154 },
    { key: '17', a: '延边', b: '安图县', c: '延边网格16', d: 155 },
    { key: '18', a: '延边', b: '图们市', c: '延边网格17', d: 156 },
    { key: '19', a: '延边', b: '图们市', c: '延边网格18', d: 157 },
    { key: '20', a: '延边', b: '龙井市', c: '延边网格19', d: 158 },
    { key: '21', a: '延边', b: '龙井市', c: '延边网格20', d: 159 },
    { key: '22', a: '延边', b: '珲春市', c: '延边网格21', d: 160 },
    { key: '23', a: '延边', b: '珲春市', c: '延边网格22', d: 161 },
    { key: '24', a: '延边', b: '珲春市', c: '延边网格23', d: 162 },
    { key: '25', a: '长春', b: '长春市', c: '长春网格1', d: 101 },
    { key: '26', a: '长春', b: '长春市', c: '长春网格2', d: 102 },
    { key: '27', a: '长春', b: '长春市', c: '长春网格3', d: 103 },
    { key: '28', a: '长春', b: '长春市', c: '长春网格4', d: 104 },
    { key: '29', a: '长春', b: '双阳区', c: '长春网格5', d: 105 },
    { key: '30', a: '长春', b: '双阳区', c: '长春网格6', d: 106 },
    { key: '31', a: '长春', b: '双阳区', c: '长春网格7', d: 107 },
    { key: '32', a: '长春', b: '双阳区', c: '长春网格8', d: 108 },
    { key: '33', a: '长春', b: '德惠市', c: '长春网格9', d: 109 },
    { key: '34', a: '长春', b: '德惠市', c: '长春网格10', d: 110 },
    { key: '35', a: '长春', b: '德惠市', c: '长春网格11', d: 111 },
    { key: '36', a: '长春', b: '农安县', c: '长春网格12', d: 112 },
    { key: '37', a: '长春', b: '农安县', c: '长春网格13', d: 113 },
    { key: '38', a: '长春', b: '农安县', c: '长春网格14', d: 114 },
    { key: '39', a: '长春', b: '九台区', c: '长春网格15', d: 115 },
    { key: '40', a: '长春', b: '九台区', c: '长春网格16', d: 116 },
    { key: '41', a: '长春', b: '九台区', c: '长春网格17', d: 117 },
    { key: '42', a: '长春', b: '九台区', c: '长春网格18', d: 118 },
    { key: '43', a: '长春', b: '榆树市', c: '长春网格19', d: 119 },
    { key: '44', a: '长春', b: '榆树市', c: '长春网格20', d: 120 },
    { key: '45', a: '长春', b: '榆树市', c: '长春网格21', d: 121 },
    { key: '46', a: '吉林', b: '吉林市', c: '吉林网格1', d: 122 },
    { key: '47', a: '吉林', b: '吉林市', c: '吉林网格2', d: 123 },
    { key: '48', a: '吉林', b: '吉林市', c: '吉林网格3', d: 124 },
    { key: '49', a: '吉林', b: '永吉县', c: '吉林网格4', d: 125 },
    { key: '50', a: '吉林', b: '永吉县', c: '吉林网格5', d: 126 },
    { key: '51', a: '吉林', b: '永吉县', c: '吉林网格6', d: 127 },
    { key: '52', a: '吉林', b: '磐石市', c: '吉林网格7', d: 128 },
    { key: '53', a: '吉林', b: '磐石市', c: '吉林网格8', d: 129 },
    { key: '54', a: '吉林', b: '磐石市', c: '吉林网格9', d: 130 },
    { key: '55', a: '吉林', b: '桦甸市', c: '吉林网格10', d: 131 },
    { key: '56', a: '吉林', b: '桦甸市', c: '吉林网格11', d: 132 },
    { key: '57', a: '吉林', b: '桦甸市', c: '吉林网格12', d: 133 },
    { key: '58', a: '吉林', b: '桦甸市', c: '吉林网格13', d: 134 },
    { key: '59', a: '吉林', b: '蛟河市', c: '吉林网格14', d: 135 },
    { key: '60', a: '吉林', b: '蛟河市', c: '吉林网格15', d: 136 },
    { key: '61', a: '吉林', b: '舒兰市', c: '吉林网格16', d: 137 },
    { key: '62', a: '吉林', b: '舒兰市', c: '吉林网格17', d: 138 },
    { key: '63', a: '吉林', b: '舒兰市', c: '吉林网格18', d: 139 },
  ];
  const mockDataAB: DataType[] = [
    {
      key: '0',
      a: '地市名称',
      b: '资费名称',
    },
    { key: '1', a: '吉林地区', b: '全家享套餐1' },
    { key: '2', a: '四平地区', b: '全家享套餐1' },
    { key: '3', a: '长春地区', b: '神州行家园卡' },
    { key: '4', a: '延边地区', b: '全家享套餐1' },
    { key: '5', a: '白城地区', b: '移动达量不限' },
    { key: '6', a: '白城地区', b: '神州行家园卡' },
  ];

  // 第二套数据 - 包含 a、b、c 列
  const mockDataABC: DataType[] = [
    {
      key: '0',
      a: '地市名称',
      b: '资费名称',
      c: '月应收费',
    },
    { key: '1', a: '吉林地区', b: '全家享套餐1', c: 235.87 },
    { key: '2', a: '四平地区', b: '全家享套餐1', c: 112.094 },
    { key: '3', a: '长春地区', b: '神州行家园卡', c: 14.302 },
    { key: '4', a: '延边地区', b: '全家享套餐1', c: 73.7 },
    { key: '5', a: '白城地区', b: '移动达量不限', c: 9.9 },
    { key: '6', a: '白城地区', b: '神州行家园卡', c: 0.748 },
  ];

  const [tableData, setTableData] = useState<DataType[]>(defaultData);
  const [loading, setLoading] = useState(false);
  const [showFilterButtons, setShowFilterButtons] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]); // 用于存储选中的地区

  const handleCellChange = (rowIndex: number, columnName: string, value: string) => {
    const columnIndex = columnName.charCodeAt(0) - 'a'.charCodeAt(0);
    console.log(`在第${rowIndex}行，第${columnIndex}列（${columnName}）输入了值：${value}`);

    const newData = [...tableData];
    newData[rowIndex] = {
      ...newData[rowIndex],
      [columnName]: value,
    };
    setTableData(newData);

    const arr = mockData.map((item) => item.d);
  };

  const handleSearch = () => {
    setLoading(true);

    setTimeout(() => {
      setTableData(mockData);
      setLoading(false);
    }, 2000);
  };

  const handleSearch1 = () => {
    setLoading(true);

    setTimeout(() => {
      setTableData(mockData1);
      setLoading(false);
    }, 2000);
  };

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleRegionChange = (region: string) => {
    if (selectedRegions.includes(region)) {
      setSelectedRegions(selectedRegions.filter((r) => r !== region));
    } else {
      setSelectedRegions([...selectedRegions, region]);
    }
  };

  const renderFilterOptions = () => {
    const regions = [
      '全选',
      '长春地区',
      '吉林地区',
      '四平地区',
      '通化地区',
      '白城地区',
      '延边地区',
    ];
    return regions.map((region, index) => (
      <div key={index} className="region-filter">
        <Checkbox
          checked={
            region === '全选'
              ? selectedRegions.length === regions.length - 1
              : selectedRegions.includes(region)
          }
          onChange={() => handleRegionChange(region)}
        >
          {region}
        </Checkbox>
        {region !== '全选' && <span>({getRegionCount(region)})</span>}
      </div>
    ));
  };
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc'); // 用于存储排序顺序
  const getRegionCount = (region: string) => {
    // 这里可以根据实际数据来计算每个地区的数量
    return Math.floor(Math.random() * 1000); // 示例数据
  };
  const [sortField, setSortField] = useState(''); // 用于存储排序字段
  const handleOk = () => {
    console.log('Selected regions:', selectedRegions);

    // 根据 selectedRegions 筛选 tableData（不包含第一行）
    let filteredData = [...tableData.slice(1)]; // 排除第一行
    if (selectedRegions.length > 0 && !selectedRegions.includes('全选')) {
      filteredData = filteredData.filter((item) => selectedRegions.includes(item.a));
    }

    // 根据 sortField 和 sortOrder 进行排序
    if (sortField) {
      filteredData.sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];

        // 处理数字和字符串的比较
        let comparison = 0;
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          comparison = aValue - bValue;
        } else {
          const aStr = String(aValue);
          const bStr = String(bValue);
          comparison = aStr.localeCompare(bStr);
        }

        return sortOrder === 'asc' ? comparison : -comparison;
      });
    }

    // 模拟加载效果
    setLoading(true);
    setTimeout(() => {
      setTableData([tableData[0], ...filteredData]); // 重新添加第一行
      setLoading(false);
    }, 2000);

    setIsModalVisible(false);
  };

  const handleCancel = () => {
    // 处理取消按钮点击事件
    setIsModalVisible(false);
  };

  // 序号列定义
  const indexColumn = {
    title: '',
    key: 'index',
    fixed: 'left',
    width: 60,
    align: 'center' as const,
    render: (_text: any, _record: any, index: number) => index + 1,
  };
  const onChange = (value: string) => {
    console.log(`selected ${value}`);
  };

  const onSearch = (value: string) => {
    console.log('search:', value);
  };

  const [selectOpen, setSelectOpen] = useState(false);
  const [selectOpen1, setSelectOpen1] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  // 修改 columns 定义中的 render 函数部分
  const columns: ColumnsType<DataType> = [
    indexColumn,
    ...columnsData.map((col, idx) => ({
      title: col,
      dataIndex: col.toLowerCase(),
      key: col.toLowerCase(),
      width: 120,
      align: 'center' as const,
      render: (text, record, index) => {
        // 第一行第一列（a列）保持 EditableCell
        if (index === 0 && col.toLowerCase() === 'a') {
          return (
            <EditableCell
              value={text}
              columnName={col.toLowerCase()}
              onChange={(value) => handleCellChange(index, col.toLowerCase(), value)}
              onBlur={(value) => {
                const columnIndex = col.toLowerCase().charCodeAt(0) - 'a'.charCodeAt(0);
                console.log(
                  `在第0行，第${columnIndex}列（${col.toLowerCase()}）失去焦点，值为：${value}`,
                );
              }}
              showFilterButton={showFilterButtons}
              onFilterButtonClick={showModal}
            />
          );
        }
        // 第一行第三列（c列）替换为 SearchColumn 组件
        // 在 TableComponent 内部添加状态管理

        // 修改 columns 定义中的 render 函数部分
        // 在组件内部添加状态管理

        // 修改 columns 定义中的 render 函数部分
        else if (index === 0 && col.toLowerCase() === 'b') {
          // 提取 c 列的数据作为选项
          const cColumnOptions = [
            {
              label: '区县名称',
              value: '区县名称',
            },
          ];

          return (
            <Select
              style={{
                width: '100%',
                border: 'none',
                boxShadow: 'none',
                textAlign: 'center',
              }}
              suffixIcon={null}
              showSearch
              value={text || undefined}
              onChange={(value) => {
                // 更新表格数据
                handleCellChange(index, col.toLowerCase(), value);
                setSelectOpen(false);
              }}
              onSearch={(searchText) => {
                // 只有当有匹配项时才打开下拉框
                const hasMatches = cColumnOptions.some((option) =>
                  option.label.toLowerCase().includes(searchText.toLowerCase()),
                );
                setSelectOpen(!!searchText && hasMatches);
              }}
              open={selectOpen}
              onBlur={() => {
                setSelectOpen(false);
              }}
              filterOption={(input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
              }
              options={cColumnOptions}
              bordered={false}
            />
          );
        } else if (index === 0 && col.toLowerCase() === 'c') {
          const cColumnOptions = [
            {
              label: '网格名称',
              value: '网格名称',
            },
          ];

          return (
            <Select
              style={{
                width: '100%',
                border: 'none',
                boxShadow: 'none',
                textAlign: 'center',
              }}
              suffixIcon={null}
              showSearch
              value={text || undefined}
              onChange={(value) => {
                // 更新表格数据
                handleCellChange(index, col.toLowerCase(), value);
                setSelectOpen1(false);
              }}
              onSearch={(searchText) => {
                // 检查输入值是否包含“长春网格1”
                const hasMatches = searchText.includes('长春网格1');
                setSelectOpen1(hasMatches);
              }}
              open={selectOpen1}
              onBlur={() => {
                setSelectOpen1(false);
              }}
              filterOption={(input, option) => {
                if (input.includes('长春网格1')) {
                  // 当输入包含“长春网格1”时，总是显示“网格名称”选项
                  return option?.label === '网格名称';
                }
                return (option?.label ?? '').toLowerCase().includes(input.toLowerCase());
              }}
              options={cColumnOptions}
              bordered={false}
            />
          );
        }
        // 第一行其他列保持 EditableCell 但不带筛选按钮
        else if (index === 0) {
          return (
            <EditableCell
              value={text}
              columnName={col.toLowerCase()}
              onChange={(value) => handleCellChange(index, col.toLowerCase(), value)}
              onBlur={(value) => {
                const columnIndex = col.toLowerCase().charCodeAt(0) - 'a'.charCodeAt(0);
                console.log(
                  `在第0行，第${columnIndex}列（${col.toLowerCase()}）失去焦点，值为：${value}`,
                );
                if (columnIndex == 4) {
                  handleSearch1();
                }
              }}
              showFilterButton={showFilterButtons}
              onFilterButtonClick={showModal}
            />
          );
        }
        // 其他行保持原样
        return <div style={{ textAlign: 'center' }}>{text}</div>;
      },
    })),
  ];

  const rowClassName = (_record: DataType, index: number) => {
    return index === 0 ? 'first-row' : '';
  };
  const mainDetailRef = useRef<any>(null);
  return (
    <>
      <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
        查询
      </Button>
      <Button style={{ marginLeft: '10px' }} type="primary">
        筛选排序
      </Button>
      <Button style={{ marginLeft: '10px' }} type="primary">
        透视图分析
      </Button>
      <Button style={{ marginLeft: '10px' }} type="primary">
        推荐维度
      </Button>
      <Button style={{ marginLeft: '10px' }} type="primary">
        查询SQL
      </Button>
     
      <Button style={{ marginLeft: '10px' }} type="primary">
          保存并发布
      </Button>
      {loading ? (
        <Spin tip="Loading..." size="large">
          <Table
            columns={columns}
            dataSource={tableData}
            bordered
            pagination={false}
            scroll={{ x: 2000 }}
            rowClassName={rowClassName}
            className="custom-table"
          />
        </Spin>
      ) : (
        <Table
          columns={columns}
          dataSource={tableData}
          bordered
          pagination={false}
          scroll={{ x: 2000 }}
          rowClassName={rowClassName}
          className="custom-table"
        />
      )}
      <Modal title="筛选条件" open={isModalVisible} onOk={handleOk} onCancel={handleCancel}>
        <div className="region-filter">{renderFilterOptions()}</div>
        <div className="clear-button">
          <Button type="link" onClick={() => setSelectedRegions([])}>
            清空
          </Button>
        </div>
        <div className="sort-options">
          <label>排序依据:</label>
          <select value={sortField} onChange={(e) => setSortField(e.target.value)}>
            <option value="">无</option>
            <option value="a">地市名称</option>
            <option value="b">资费名称</option>
            <option value="c">月应收费</option>
            <option value="d">区县名称</option>
          </select>
          {sortField && (
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
              style={{ marginLeft: 10 }}
            >
              <option value="asc">升序</option>
              <option value="desc">降序</option>
            </select>
          )}
        </div>
      </Modal>
      <MainDetail tableData={tableData} ref={mainDetailRef} />
    </>
  );
};

export default TableComponent;

import React, { useState, useRef, useEffect } from 'react';
import { Table, Input, Button, Spin, Modal, Checkbox, Select, message, Form, Cascader } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import './index.less';
import MainDetail from './components/mainDetail';
import { history } from 'umi'; // 导入 useRouter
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
    { key: '1', a: '省份名称', b: '区域名称', c: '区县名称', d: '新增用户数' },
    { key: '2', a: '吉林省', b: '长春', c: '德惠市', d: 330 },
    { key: '3', a: '吉林省', b: '长春', c: '九台区', d: 466 },
    { key: '4', a: '吉林省', b: '长春', c: '农安县', d: 339 },
    { key: '5', a: '吉林省', b: '长春', c: '双阳区', d: 426 },
    { key: '6', a: '吉林省', b: '长春', c: '榆树市', d: 360 },
    { key: '7', a: '吉林省', b: '长春', c: '长春市', d: 410 },
    { key: '8', a: '吉林省', b: '吉林', c: '桦甸市', d: 530 },
    { key: '9', a: '吉林省', b: '吉林', c: '吉林市', d: 369 },
    { key: '10', a: '吉林省', b: '吉林', c: '蛟河市', d: 271 },
    { key: '11', a: '吉林省', b: '吉林', c: '磐石市', d: 387 },
    { key: '12', a: '吉林省', b: '吉林', c: '舒兰市', d: 414 },
    { key: '13', a: '吉林省', b: '吉林', c: '永吉县', d: 378 },
    { key: '14', a: '吉林省', b: '延边', c: '安图县', d: 462 },
    { key: '15', a: '吉林省', b: '延边', c: '敦化市', d: 578 },
    { key: '16', a: '吉林省', b: '延边', c: '和龙市', d: 453 },
    { key: '17', a: '吉林省', b: '延边', c: '珲春市', d: 483 },
    { key: '18', a: '吉林省', b: '延边', c: '龙井市', d: 317 },
    { key: '19', a: '吉林省', b: '延边', c: '图们市', d: 313 },
    { key: '20', a: '吉林省', b: '延边', c: '汪清县', d: 444 },
    { key: '21', a: '吉林省', b: '延边', c: '延吉市', d: 423 },
  ];
  const mockDataAB: DataType[] = [
    { key: '1', a: '省份', b: '区域名称', c: '区县名称', d: '网格名称', e: '新增用户数' },
    { key: '2', a: '吉林省', b: '长春', c: '长春市', d: '长春网格1', e: 101 },
    { key: '3', a: '吉林省', b: '长春', c: '长春市', d: '长春网格2', e: 102 },
    { key: '4', a: '吉林省', b: '长春', c: '长春市', d: '长春网格3', e: 103 },
    { key: '5', a: '吉林省', b: '长春', c: '长春市', d: '长春网格4', e: 104 },
    { key: '6', a: '吉林省', b: '长春', c: '双阳区', d: '长春网格5', e: 105 },
    { key: '7', a: '吉林省', b: '长春', c: '双阳区', d: '长春网格6', e: 106 },
    { key: '8', a: '吉林省', b: '长春', c: '双阳区', d: '长春网格7', e: 107 },
    { key: '9', a: '吉林省', b: '长春', c: '双阳区', d: '长春网格8', e: 108 },
    { key: '10', a: '吉林省', b: '长春', c: '德惠市', d: '长春网格9', e: 109 },
    { key: '11', a: '吉林省', b: '长春', c: '德惠市', d: '长春网格10', e: 110 },
    { key: '12', a: '吉林省', b: '长春', c: '德惠市', d: '长春网格11', e: 111 },
    { key: '13', a: '吉林省', b: '长春', c: '农安县', d: '长春网格12', e: 112 },
    { key: '14', a: '吉林省', b: '长春', c: '农安县', d: '长春网格13', e: 113 },
    { key: '15', a: '吉林省', b: '长春', c: '农安县', d: '长春网格14', e: 114 },
    { key: '16', a: '吉林省', b: '长春', c: '九台区', d: '长春网格15', e: 115 },
    { key: '17', a: '吉林省', b: '长春', c: '九台区', d: '长春网格16', e: 116 },
    { key: '18', a: '吉林省', b: '长春', c: '九台区', d: '长春网格17', e: 117 },
    { key: '19', a: '吉林省', b: '长春', c: '九台区', d: '长春网格18', e: 118 },
    { key: '20', a: '吉林省', b: '长春', c: '榆树市', d: '长春网格19', e: 119 },
    { key: '21', a: '吉林省', b: '长春', c: '榆树市', d: '长春网格20', e: 120 },
    { key: '22', a: '吉林省', b: '长春', c: '榆树市', d: '长春网格21', e: 121 },
    { key: '23', a: '吉林省', b: '吉林', c: '吉林市', d: '吉林网格1', e: 122 },
    { key: '24', a: '吉林省', b: '吉林', c: '吉林市', d: '吉林网格2', e: 123 },
    { key: '25', a: '吉林省', b: '吉林', c: '吉林市', d: '吉林网格3', e: 124 },
    { key: '26', a: '吉林省', b: '吉林', c: '永吉县', d: '吉林网格4', e: 125 },
    { key: '27', a: '吉林省', b: '吉林', c: '永吉县', d: '吉林网格5', e: 126 },
    { key: '28', a: '吉林省', b: '吉林', c: '永吉县', d: '吉林网格6', e: 127 },
    { key: '29', a: '吉林省', b: '吉林', c: '磐石市', d: '吉林网格7', e: 128 },
    { key: '30', a: '吉林省', b: '吉林', c: '磐石市', d: '吉林网格8', e: 129 },
    { key: '31', a: '吉林省', b: '吉林', c: '磐石市', d: '吉林网格9', e: 130 },
    { key: '32', a: '吉林省', b: '吉林', c: '桦甸市', d: '吉林网格10', e: 131 },
    { key: '33', a: '吉林省', b: '吉林', c: '桦甸市', d: '吉林网格11', e: 132 },
    { key: '34', a: '吉林省', b: '吉林', c: '桦甸市', d: '吉林网格12', e: 133 },
    { key: '35', a: '吉林省', b: '吉林', c: '桦甸市', d: '吉林网格13', e: 134 },
    { key: '36', a: '吉林省', b: '吉林', c: '蛟河市', d: '吉林网格14', e: 135 },
    { key: '37', a: '吉林省', b: '吉林', c: '蛟河市', d: '吉林网格15', e: 136 },
    { key: '38', a: '吉林省', b: '吉林', c: '舒兰市', d: '吉林网格16', e: 137 },
    { key: '39', a: '吉林省', b: '吉林', c: '舒兰市', d: '吉林网格17', e: 138 },
    { key: '40', a: '吉林省', b: '吉林', c: '舒兰市', d: '吉林网格18', e: 139 },
    { key: '41', a: '吉林省', b: '延边', c: '延吉市', d: '延边网格1', e: 140 },
    { key: '42', a: '吉林省', b: '延边', c: '延吉市', d: '延边网格2', e: 141 },
    { key: '43', a: '吉林省', b: '延边', c: '延吉市', d: '延边网格3', e: 142 },
    { key: '44', a: '吉林省', b: '延边', c: '敦化市', d: '延边网格4', e: 143 },
    { key: '45', a: '吉林省', b: '延边', c: '敦化市', d: '延边网格5', e: 144 },
    { key: '46', a: '吉林省', b: '延边', c: '敦化市', d: '延边网格6', e: 145 },
    { key: '47', a: '吉林省', b: '延边', c: '敦化市', d: '延边网格7', e: 146 },
    { key: '48', a: '吉林省', b: '延边', c: '汪清县', d: '延边网格8', e: 147 },
    { key: '49', a: '吉林省', b: '延边', c: '汪清县', d: '延边网格9', e: 148 },
    { key: '50', a: '吉林省', b: '延边', c: '汪清县', d: '延边网格10', e: 149 },
    { key: '51', a: '吉林省', b: '延边', c: '和龙市', d: '延边网格11', e: 150 },
    { key: '52', a: '吉林省', b: '延边', c: '和龙市', d: '延边网格12', e: 151 },
    { key: '53', a: '吉林省', b: '延边', c: '和龙市', d: '延边网格13', e: 152 },
    { key: '54', a: '吉林省', b: '延边', c: '安图县', d: '延边网格14', e: 153 },
    { key: '55', a: '吉林省', b: '延边', c: '安图县', d: '延边网格15', e: 154 },
    { key: '56', a: '吉林省', b: '延边', c: '安图县', d: '延边网格16', e: 155 },
    { key: '57', a: '吉林省', b: '延边', c: '图们市', d: '延边网格17', e: 156 },
    { key: '58', a: '吉林省', b: '延边', c: '图们市', d: '延边网格18', e: 157 },
    { key: '59', a: '吉林省', b: '延边', c: '龙井市', d: '延边网格19', e: 158 },
    { key: '60', a: '吉林省', b: '延边', c: '龙井市', d: '延边网格20', e: 159 },
    { key: '61', a: '吉林省', b: '延边', c: '珲春市', d: '延边网格21', e: 160 },
    { key: '62', a: '吉林省', b: '延边', c: '珲春市', d: '延边网格22', e: 161 },
    { key: '63', a: '吉林省', b: '延边', c: '珲春市', d: '延边网格23', e: 162 },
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
    // if (columnIndex === 2) {
    //   setTableData(mockDataABC);
    // }
    // const arr = mockData.map((item) => item.d);

    // if (columnIndex === 3 && arr.includes(value)) {
    //   setTableData(mockData);
    // }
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
    // 从 mockData 中提取第一列（a列）的数据，排除第一行
    const regionsFromData = mockData
      .slice(1) // 排除第一行（标题行）
      .map((item) => item.a) // 提取 a 列数据
      .filter((value, index, self) => self.indexOf(value) === index); // 去重

    // 添加"全选"选项
    const regions = ['全选', ...regionsFromData];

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
    // 模拟加载效果
    setLoading(true);
    setTimeout(() => {
      setTableData(mockDataAB); // 重新添加第一行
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
        else if (index === 0 && col.toLowerCase() === 'c') {
          // 提取 c 列的数据作为选项
          const cColumnOptions = [
            {
              label: '月应收费',
              value: '月应收费',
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
        } else if (index === 0 && col.toLowerCase() === 'd') {
          return (
            <Input
              value={text}
              onChange={(e) => handleCellChange(index, col.toLowerCase(), e.target.value)}
              onBlur={(e) => {
                // 失去焦点后，将内容设置为"区县名称"
                handleCellChange(index, col.toLowerCase(), e.target.value);
              }}
              style={{
                width: '100%',
                border: 'none',
                textAlign: 'center',
              }}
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
                // if (columnIndex == 4) {
                //   handleSearch1();
                // }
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
  const [open, setOpen] = useState(false);
  const onClose = () => {
    setOpen(false);
  };

  const [open1, setOpen1] = useState(false);
  const [name, setName] = useState('');
  const onClose1 = () => {
    setOpen1(false);
  };
  const rowClassName = (_record: DataType, index: number) => {
    return index === 0 ? 'first-row' : '';
  };
  const [selectedDimensions, setSelectedDimensions] = useState<string[]>([
    '省份名称',
    '区域名称',
    '区县名称',
  ]); // 已选维度
  const [availableDimensions, setAvailableDimensions] = useState<string[]>(['网格名称']); // 可选维度
  const handleDimensionChange = (dimension: string) => {
    if (selectedDimensions.includes(dimension)) {
      // 如果已选维度中包含该维度，则移除
      setSelectedDimensions(selectedDimensions.filter((d) => d !== dimension));
    } else {
      // 如果未选中，则添加到已选维度
      setSelectedDimensions([...selectedDimensions, dimension]);
    }
  };
  const mainDetailRef = useRef<any>(null);
  const [form] = Form.useForm();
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
      <Button
        type="primary"
        style={{ marginLeft: '10px' }}
        onClick={() => {
          setIsModalVisible(true);
        }}
      >
        推荐维度
      </Button>
      <Button
        type="primary"
        style={{ marginLeft: '10px' }}
        onClick={() => {
          setOpen(true);
        }}
      >
        查询SQL
      </Button>

      <Button
        type="primary"
        style={{ marginLeft: '10px' }}
        onClick={() => {
          setOpen1(true);
        }}
      >
        保存并发布
      </Button>
      <Spin spinning={loading} size="large">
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

      <Modal title="推荐维度" open={isModalVisible} onOk={handleOk} onCancel={handleCancel}>
        <Form>
          <Form.Item label="已选维度">
            <Checkbox.Group
              defaultValue={['1', '2', '3']}
              options={[
                { label: '省份名称', value: '1' },
                { label: '区域名称', value: '2' },
                { label: '区县名称', value: '3' },
              ]}
            />
          </Form.Item>
          <Form.Item label="可选维度">
            <Checkbox.Group options={[{ label: '网格名称', value: '4' }]} />
          </Form.Item>
        </Form>
      </Modal>
      <MainDetail tableData={tableData} ref={mainDetailRef} />
      <Modal width={600} title="查询SQL" onCancel={onClose} onOk={onClose} open={open}>
        SELECT <br />
        &nbsp;&nbsp;&nbsp;&nbsp;B.PROV_NAME , -- 省份名称
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;B.AREA_NAME , -- 区域名称
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;B.COUNTRY_ID , -- 网格名称
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;B.GRIDBLOCK_NAME , -- 网格名称
        <br />
        SUM(A.NEW_USR_COUNT) -- 新增用户数 - 指标 - 求和
        <br />
        FROM DM_D_USER_CNT A -- 用户数指标统计模型表
        <br />
        INNER JOIN W_AREA_CITY_GRIDBLOCK B -- 省份区域区县网格维度模型实例表
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;ON A.GRIDBLOCK_ID = B.GRIDBLOCK_ID ;
      </Modal>

      <Modal
        title="报表发布"
        onCancel={onClose1}
        onOk={() => {
          onClose1();
          setLoading(true);
          setTimeout(() => {
            setLoading(false);
            message.success('发布成功');
            // 通过查询参数传递数据
            history.push({
              pathname: '/peek/table',
              search: '?from=multiDimensions&status=published',
              state: {
                tableName: form.getFieldValue('tableName'),
                publishTime: new Date().toISOString(),
                path: form.getFieldValue('path'), // 传递表格数据
                desc: form.getFieldValue('desc'),
              },
            });
          }, 2000);
        }}
        open={open1}
      >
        <Form form={form}>
          <Form.Item label="报表名称" name="tableName">
            <Input />
          </Form.Item>
          <Form.Item label="路径" name="path">
            <Cascader
              options={[
                {
                  value: '业务报表',
                  label: '业务报表',
                  children: [
                    {
                      value: '测试库',
                      label: '测试库',
                      children: [
                        {
                          value: 'TEST01',
                          label: 'TEST01',
                        },
                      ],
                    },
                  ],
                },
              ]}
            />
          </Form.Item>
          <Form.Item label="备注" name="desc">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default TableComponent;

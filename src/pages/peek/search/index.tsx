import React, { useState, useRef } from 'react';
import { Table, Input, Button, Spin, Modal, Checkbox, Form, Select } from 'antd';
import { SearchOutlined, FilterOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import './index.less';
import MainDetail from './components/mainDetail';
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
    { key: '1', a: '区域名称', b: '区县名称', c: '网格名称', d: '新增用户数', e: '失效用户数' },
    { key: '2', a: '延边', b: '延吉市', c: '延边网格1', d: 140, e: 88 },
    { key: '3', a: '延边', b: '延吉市', c: '延边网格2', d: 141, e: 90 },
    { key: '4', a: '延边', b: '延吉市', c: '延边网格3', d: 142, e: 92 },
    { key: '5', a: '延边', b: '敦化市', c: '延边网格4', d: 143, e: 94 },
    { key: '6', a: '延边', b: '敦化市', c: '延边网格5', d: 144, e: 96 },
    { key: '7', a: '延边', b: '敦化市', c: '延边网格6', d: 145, e: 98 },
    { key: '8', a: '延边', b: '敦化市', c: '延边网格7', d: 146, e: 100 },
    { key: '9', a: '延边', b: '汪清县', c: '延边网格8', d: 147, e: 102 },
    { key: '10', a: '延边', b: '汪清县', c: '延边网格9', d: 148, e: 104 },
    { key: '11', a: '延边', b: '汪清县', c: '延边网格10', d: 149, e: 106 },
    { key: '12', a: '延边', b: '和龙市', c: '延边网格11', d: 150, e: 108 },
    { key: '13', a: '延边', b: '和龙市', c: '延边网格12', d: 151, e: 110 },
    { key: '14', a: '延边', b: '和龙市', c: '延边网格13', d: 152, e: 112 },
    { key: '15', a: '延边', b: '安图县', c: '延边网格14', d: 153, e: 114 },
    { key: '16', a: '延边', b: '安图县', c: '延边网格15', d: 154, e: 116 },
    { key: '17', a: '延边', b: '安图县', c: '延边网格16', d: 155, e: 118 },
    { key: '18', a: '延边', b: '图们市', c: '延边网格17', d: 156, e: 120 },
    { key: '19', a: '延边', b: '图们市', c: '延边网格18', d: 157, e: 122 },
    { key: '20', a: '延边', b: '龙井市', c: '延边网格19', d: 158, e: 124 },
    { key: '21', a: '延边', b: '龙井市', c: '延边网格20', d: 159, e: 126 },
    { key: '22', a: '延边', b: '珲春市', c: '延边网格21', d: 160, e: 128 },
    { key: '23', a: '延边', b: '珲春市', c: '延边网格22', d: 161, e: 130 },
    { key: '24', a: '延边', b: '珲春市', c: '延边网格23', d: 162, e: 132 },
    { key: '25', a: '长春', b: '长春市', c: '长春网格1', d: 101, e: 10 },
    { key: '26', a: '长春', b: '长春市', c: '长春网格2', d: 102, e: 12 },
    { key: '27', a: '长春', b: '长春市', c: '长春网格3', d: 103, e: 14 },
    { key: '28', a: '长春', b: '长春市', c: '长春网格4', d: 104, e: 16 },
    { key: '29', a: '长春', b: '双阳区', c: '长春网格5', d: 105, e: 18 },
    { key: '30', a: '长春', b: '双阳区', c: '长春网格6', d: 106, e: 20 },
    { key: '31', a: '长春', b: '双阳区', c: '长春网格7', d: 107, e: 22 },
    { key: '32', a: '长春', b: '双阳区', c: '长春网格8', d: 108, e: 24 },
    { key: '33', a: '长春', b: '德惠市', c: '长春网格9', d: 109, e: 26 },
    { key: '34', a: '长春', b: '德惠市', c: '长春网格10', d: 110, e: 28 },
    { key: '35', a: '长春', b: '德惠市', c: '长春网格11', d: 111, e: 30 },
    { key: '36', a: '长春', b: '农安县', c: '长春网格12', d: 112, e: 32 },
    { key: '37', a: '长春', b: '农安县', c: '长春网格13', d: 113, e: 34 },
    { key: '38', a: '长春', b: '农安县', c: '长春网格14', d: 114, e: 36 },
    { key: '39', a: '长春', b: '九台区', c: '长春网格15', d: 115, e: 38 },
    { key: '40', a: '长春', b: '九台区', c: '长春网格16', d: 116, e: 40 },
    { key: '41', a: '长春', b: '九台区', c: '长春网格17', d: 117, e: 42 },
    { key: '42', a: '长春', b: '九台区', c: '长春网格18', d: 118, e: 44 },
    { key: '43', a: '长春', b: '榆树市', c: '长春网格19', d: 119, e: 46 },
    { key: '44', a: '长春', b: '榆树市', c: '长春网格20', d: 120, e: 48 },
    { key: '45', a: '长春', b: '榆树市', c: '长春网格21', d: 121, e: 50 },
    { key: '46', a: '吉林', b: '吉林市', c: '吉林网格1', d: 122, e: 52 },
    { key: '47', a: '吉林', b: '吉林市', c: '吉林网格2', d: 123, e: 54 },
    { key: '48', a: '吉林', b: '吉林市', c: '吉林网格3', d: 124, e: 56 },
    { key: '49', a: '吉林', b: '永吉县', c: '吉林网格4', d: 125, e: 58 },
    { key: '50', a: '吉林', b: '永吉县', c: '吉林网格5', d: 126, e: 60 },
    { key: '51', a: '吉林', b: '永吉县', c: '吉林网格6', d: 127, e: 62 },
    { key: '52', a: '吉林', b: '磐石市', c: '吉林网格7', d: 128, e: 64 },
    { key: '53', a: '吉林', b: '磐石市', c: '吉林网格8', d: 129, e: 66 },
    { key: '54', a: '吉林', b: '磐石市', c: '吉林网格9', d: 130, e: 68 },
    { key: '55', a: '吉林', b: '桦甸市', c: '吉林网格10', d: 131, e: 70 },
    { key: '56', a: '吉林', b: '桦甸市', c: '吉林网格11', d: 132, e: 72 },
    { key: '57', a: '吉林', b: '桦甸市', c: '吉林网格12', d: 133, e: 74 },
    { key: '58', a: '吉林', b: '桦甸市', c: '吉林网格13', d: 134, e: 76 },
    { key: '59', a: '吉林', b: '蛟河市', c: '吉林网格14', d: 135, e: 78 },
    { key: '60', a: '吉林', b: '蛟河市', c: '吉林网格15', d: 136, e: 80 },
    { key: '61', a: '吉林', b: '舒兰市', c: '吉林网格16', d: 137, e: 82 },
    { key: '62', a: '吉林', b: '舒兰市', c: '吉林网格17', d: 138, e: 84 },
    { key: '63', a: '吉林', b: '舒兰市', c: '吉林网格18', d: 139, e: 86 },
  ];

  const mockData1: DataType[] = [
    {
      key: '1',
      a: '区域名称',
      b: '区县名称',
      c: '网格名称',
      d: '新增用户数',
      e: '失效用户数',
      f: '净增用户数',
    },
    { key: '2', a: '延边', b: '延吉市', c: '延边网格1', d: 140, e: 88, f: 52 },
    { key: '3', a: '延边', b: '延吉市', c: '延边网格2', d: 141, e: 90, f: 51 },
    { key: '4', a: '延边', b: '延吉市', c: '延边网格3', d: 142, e: 92, f: 50 },
    { key: '5', a: '延边', b: '敦化市', c: '延边网格4', d: 143, e: 94, f: 49 },
    { key: '6', a: '延边', b: '敦化市', c: '延边网格5', d: 144, e: 96, f: 48 },
    { key: '7', a: '延边', b: '敦化市', c: '延边网格6', d: 145, e: 98, f: 47 },
    { key: '8', a: '延边', b: '敦化市', c: '延边网格7', d: 146, e: 100, f: 46 },
    { key: '9', a: '延边', b: '汪清县', c: '延边网格8', d: 147, e: 102, f: 45 },
    { key: '10', a: '延边', b: '汪清县', c: '延边网格9', d: 148, e: 104, f: 44 },
    { key: '11', a: '延边', b: '汪清县', c: '延边网格10', d: 149, e: 106, f: 43 },
    { key: '12', a: '延边', b: '和龙市', c: '延边网格11', d: 150, e: 108, f: 42 },
    { key: '13', a: '延边', b: '和龙市', c: '延边网格12', d: 151, e: 110, f: 41 },
    { key: '14', a: '延边', b: '和龙市', c: '延边网格13', d: 152, e: 112, f: 40 },
    { key: '15', a: '延边', b: '安图县', c: '延边网格14', d: 153, e: 114, f: 39 },
    { key: '16', a: '延边', b: '安图县', c: '延边网格15', d: 154, e: 116, f: 38 },
    { key: '17', a: '延边', b: '安图县', c: '延边网格16', d: 155, e: 118, f: 37 },
    { key: '18', a: '延边', b: '图们市', c: '延边网格17', d: 156, e: 120, f: 36 },
    { key: '19', a: '延边', b: '图们市', c: '延边网格18', d: 157, e: 122, f: 35 },
    { key: '20', a: '延边', b: '龙井市', c: '延边网格19', d: 158, e: 124, f: 34 },
    { key: '21', a: '延边', b: '龙井市', c: '延边网格20', d: 159, e: 126, f: 33 },
    { key: '22', a: '延边', b: '珲春市', c: '延边网格21', d: 160, e: 128, f: 32 },
    { key: '23', a: '延边', b: '珲春市', c: '延边网格22', d: 161, e: 130, f: 31 },
    { key: '24', a: '延边', b: '珲春市', c: '延边网格23', d: 162, e: 132, f: 30 },
    { key: '25', a: '长春', b: '长春市', c: '长春网格1', d: 101, e: 10, f: 91 },
    { key: '26', a: '长春', b: '长春市', c: '长春网格2', d: 102, e: 12, f: 90 },
    { key: '27', a: '长春', b: '长春市', c: '长春网格3', d: 103, e: 14, f: 89 },
    { key: '28', a: '长春', b: '长春市', c: '长春网格4', d: 104, e: 16, f: 88 },
    { key: '29', a: '长春', b: '双阳区', c: '长春网格5', d: 105, e: 18, f: 87 },
    { key: '30', a: '长春', b: '双阳区', c: '长春网格6', d: 106, e: 20, f: 86 },
    { key: '31', a: '长春', b: '双阳区', c: '长春网格7', d: 107, e: 22, f: 85 },
    { key: '32', a: '长春', b: '双阳区', c: '长春网格8', d: 108, e: 24, f: 84 },
    { key: '33', a: '长春', b: '德惠市', c: '长春网格9', d: 109, e: 26, f: 83 },
    { key: '34', a: '长春', b: '德惠市', c: '长春网格10', d: 110, e: 28, f: 82 },
    { key: '35', a: '长春', b: '德惠市', c: '长春网格11', d: 111, e: 30, f: 81 },
    { key: '36', a: '长春', b: '农安县', c: '长春网格12', d: 112, e: 32, f: 80 },
    { key: '37', a: '长春', b: '农安县', c: '长春网格13', d: 113, e: 34, f: 79 },
    { key: '38', a: '长春', b: '农安县', c: '长春网格14', d: 114, e: 36, f: 78 },
    { key: '39', a: '长春', b: '九台区', c: '长春网格15', d: 115, e: 38, f: 77 },
    { key: '40', a: '长春', b: '九台区', c: '长春网格16', d: 116, e: 40, f: 76 },
    { key: '41', a: '长春', b: '九台区', c: '长春网格17', d: 117, e: 42, f: 75 },
    { key: '42', a: '长春', b: '九台区', c: '长春网格18', d: 118, e: 44, f: 74 },
    { key: '43', a: '长春', b: '榆树市', c: '长春网格19', d: 119, e: 46, f: 73 },
    { key: '44', a: '长春', b: '榆树市', c: '长春网格20', d: 120, e: 48, f: 72 },
    { key: '45', a: '长春', b: '榆树市', c: '长春网格21', d: 121, e: 50, f: 71 },
    { key: '46', a: '吉林', b: '吉林市', c: '吉林网格1', d: 122, e: 52, f: 70 },
    { key: '47', a: '吉林', b: '吉林市', c: '吉林网格2', d: 123, e: 54, f: 69 },
    { key: '48', a: '吉林', b: '吉林市', c: '吉林网格3', d: 124, e: 56, f: 68 },
    { key: '49', a: '吉林', b: '永吉县', c: '吉林网格4', d: 125, e: 58, f: 67 },
    { key: '50', a: '吉林', b: '永吉县', c: '吉林网格5', d: 126, e: 60, f: 66 },
    { key: '51', a: '吉林', b: '永吉县', c: '吉林网格6', d: 127, e: 62, f: 65 },
    { key: '52', a: '吉林', b: '磐石市', c: '吉林网格7', d: 128, e: 64, f: 64 },
    { key: '53', a: '吉林', b: '磐石市', c: '吉林网格8', d: 129, e: 66, f: 63 },
    { key: '54', a: '吉林', b: '磐石市', c: '吉林网格9', d: 130, e: 68, f: 62 },
    { key: '55', a: '吉林', b: '桦甸市', c: '吉林网格10', d: 131, e: 70, f: 61 },
    { key: '56', a: '吉林', b: '桦甸市', c: '吉林网格11', d: 132, e: 72, f: 60 },
    { key: '57', a: '吉林', b: '桦甸市', c: '吉林网格12', d: 133, e: 74, f: 59 },
    { key: '58', a: '吉林', b: '桦甸市', c: '吉林网格13', d: 134, e: 76, f: 58 },
    { key: '59', a: '吉林', b: '蛟河市', c: '吉林网格14', d: 135, e: 78, f: 57 },
    { key: '60', a: '吉林', b: '蛟河市', c: '吉林网格15', d: 136, e: 80, f: 56 },
    { key: '61', a: '吉林', b: '舒兰市', c: '吉林网格16', d: 137, e: 82, f: 55 },
    { key: '62', a: '吉林', b: '舒兰市', c: '吉林网格17', d: 138, e: 84, f: 54 },
    { key: '63', a: '吉林', b: '舒兰市', c: '吉林网格18', d: 139, e: 86, f: 53 },
  ];
  const [tableData, setTableData] = useState<DataType[]>(defaultData);
  const [loading, setLoading] = useState(false);
  const [showFilterButtons, setShowFilterButtons] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]); // 用于存储选中的地区

  const handleCellChange = (rowIndex: number, columnName: string, value: string) => {
    const columnIndex = columnName.charCodeAt(0) - 'a'.charCodeAt(0);
    console.log(`在第${rowIndex}行，第${columnIndex}列（${columnName}）输入了值：${value}`);
    if (columnIndex === 5 && value === '公式') {
      setShow(true);
    }
    const newData = [...tableData];
    newData[rowIndex] = {
      ...newData[rowIndex],
      [columnName]: value,
    };
    setTableData(newData);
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
  const [fifterChecked, setFifterChecked] = useState('');
  const renderFilterOptions = () => {
    const options = [
      { label: '全选', value: '全选' },
      { label: '长春', value: '长春' },
      { label: '吉林', value: '吉林' },
      { label: '延边', value: '延边' },
    ];
    return (
      <Checkbox.Group
        options={options}
        onChange={(values) => {
          console.log('Selected values:', values[0]);

          setFifterChecked(values[0]);
        }}
      />
    );
  };
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc'); // 用于存储排序顺序
  const getRegionCount = (region: string) => {
    // 这里可以根据实际数据来计算每个地区的数量
    return Math.floor(Math.random() * 1000); // 示例数据
  };
  const [sortField, setSortField] = useState(''); // 用于存储排序字段

  const fifterData = [
    {
      key: '1',
      a: '区域名称',
      b: '区县名称',
      c: '网格名称',
      d: '新增用户数',
      e: '失效用户数',
      f: '净增用户数',
    },
    { key: '2', a: '长春', b: '长春市', c: '长春网格1', d: 101, e: 10, f: 91 },
    { key: '3', a: '长春', b: '长春市', c: '长春网格2', d: 102, e: 12, f: 90 },
    { key: '4', a: '长春', b: '长春市', c: '长春网格3', d: 103, e: 14, f: 89 },
    { key: '5', a: '长春', b: '长春市', c: '长春网格4', d: 104, e: 16, f: 88 },
    { key: '6', a: '长春', b: '双阳区', c: '长春网格5', d: 105, e: 18, f: 87 },
    { key: '7', a: '长春', b: '双阳区', c: '长春网格6', d: 106, e: 20, f: 86 },
    { key: '8', a: '长春', b: '双阳区', c: '长春网格7', d: 107, e: 22, f: 85 },
    { key: '9', a: '长春', b: '双阳区', c: '长春网格8', d: 108, e: 24, f: 84 },
    { key: '10', a: '长春', b: '德惠市', c: '长春网格9', d: 109, e: 26, f: 83 },
    { key: '11', a: '长春', b: '德惠市', c: '长春网格10', d: 110, e: 28, f: 82 },
    { key: '12', a: '长春', b: '德惠市', c: '长春网格11', d: 111, e: 30, f: 81 },
    { key: '13', a: '长春', b: '农安县', c: '长春网格12', d: 112, e: 32, f: 80 },
    { key: '14', a: '长春', b: '农安县', c: '长春网格13', d: 113, e: 34, f: 79 },
    { key: '15', a: '长春', b: '农安县', c: '长春网格14', d: 114, e: 36, f: 78 },
    { key: '16', a: '长春', b: '九台区', c: '长春网格15', d: 115, e: 38, f: 77 },
    { key: '17', a: '长春', b: '九台区', c: '长春网格16', d: 116, e: 40, f: 76 },
    { key: '18', a: '长春', b: '九台区', c: '长春网格17', d: 117, e: 42, f: 75 },
    { key: '19', a: '长春', b: '九台区', c: '长春网格18', d: 118, e: 44, f: 74 },
    { key: '20', a: '长春', b: '榆树市', c: '长春网格19', d: 119, e: 46, f: 73 },
    { key: '21', a: '长春', b: '榆树市', c: '长春网格20', d: 120, e: 48, f: 72 },
    { key: '22', a: '长春', b: '榆树市', c: '长春网格21', d: 121, e: 50, f: 71 },
  ];

  const sortOrderData = [
    {
      key: '1',
      a: '区域名称',
      b: '区县名称',
      c: '网格名称',
      d: '新增用户数',
      e: '失效用户数',
      f: '净增用户数',
    },
    { key: '2', a: '长春', b: '德惠市', c: '长春网格9', d: 109, e: 26, f: 83 },
    { key: '3', a: '长春', b: '双阳区', c: '长春网格8', d: 108, e: 24, f: 84 },
    { key: '4', a: '长春', b: '双阳区', c: '长春网格7', d: 107, e: 22, f: 85 },
    { key: '5', a: '长春', b: '双阳区', c: '长春网格6', d: 106, e: 20, f: 86 },
    { key: '6', a: '长春', b: '双阳区', c: '长春网格5', d: 105, e: 18, f: 87 },
    { key: '7', a: '长春', b: '长春市', c: '长春网格4', d: 104, e: 16, f: 88 },
    { key: '8', a: '长春', b: '长春市', c: '长春网格3', d: 103, e: 14, f: 89 },
    { key: '9', a: '长春', b: '榆树市', c: '长春网格21', d: 121, e: 50, f: 71 },
    { key: '10', a: '长春', b: '榆树市', c: '长春网格20', d: 120, e: 48, f: 72 },
    { key: '11', a: '长春', b: '长春市', c: '长春网格2', d: 102, e: 12, f: 90 },
    { key: '12', a: '长春', b: '榆树市', c: '长春网格19', d: 119, e: 46, f: 73 },
    { key: '13', a: '长春', b: '九台区', c: '长春网格18', d: 118, e: 44, f: 74 },
    { key: '14', a: '长春', b: '九台区', c: '长春网格17', d: 117, e: 42, f: 75 },
    { key: '15', a: '长春', b: '九台区', c: '长春网格16', d: 116, e: 40, f: 76 },
    { key: '16', a: '长春', b: '九台区', c: '长春网格15', d: 115, e: 38, f: 77 },
    { key: '17', a: '长春', b: '农安县', c: '长春网格14', d: 114, e: 36, f: 78 },
    { key: '18', a: '长春', b: '农安县', c: '长春网格13', d: 113, e: 34, f: 79 },
    { key: '19', a: '长春', b: '农安县', c: '长春网格12', d: 112, e: 32, f: 80 },
    { key: '20', a: '长春', b: '德惠市', c: '长春网格11', d: 111, e: 30, f: 81 },
    { key: '21', a: '长春', b: '德惠市', c: '长春网格10', d: 110, e: 28, f: 82 },
    { key: '22', a: '长春', b: '长春市', c: '长春网格1', d: 101, e: 10, f: 91 },
  ];
  const handleOk = () => {
    setLoading(true);
    if (fifterChecked === '长春') {
      // 模拟加载效果
      setTimeout(() => {
        setTableData(fifterData); // 重新添加第一行
        setLoading(false);
      }, 2000);
    }
    if (sortOrderShow) {
      // 模拟加载效果
      setTimeout(() => {
        setTableData(sortOrderData); // 重新添加第一行
        setLoading(false);
      }, 2000);
    }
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

  const columns: ColumnsType<DataType> = [
    indexColumn,
    ...columnsData.map((col, idx) => ({
      title: col,
      dataIndex: col.toLowerCase(),
      key: col.toLowerCase(),
      width: 120,
      align: 'center' as const,
      render: (text, record, index) => {
        if (index === 0) {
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
                // if (columnIndex == 5) {
                //   handleSearch1();
                // }
              }}
              showFilterButton={showFilterButtons}
              onFilterButtonClick={showModal}
            />
          );
        }
        return <div style={{ textAlign: 'center' }}>{text}</div>;
      },
    })),
  ];
  const [sortOrderShow, setSortOrderShow] = useState(false);
  const rowClassName = (_record: DataType, index: number) => {
    return index === 0 ? 'first-row' : '';
  };
  const mainDetailRef = useRef<any>(null);
  const [show, setShow] = useState(false);
  const chaData = [
    {
      key: '1',
      a: '区域名称',
      b: '区县名称',
      c: '网格名称',
      d: '新增用户数',
      e: '失效用户数',
      f: '净增用户数',
    },
    { key: '2', a: '延边', b: '延吉市', c: '延边网格1', d: 140, e: 88, f: 52 },
    { key: '3', a: '延边', b: '延吉市', c: '延边网格2', d: 141, e: 90, f: 51 },
    { key: '4', a: '延边', b: '延吉市', c: '延边网格3', d: 142, e: 92, f: 50 },
    { key: '5', a: '延边', b: '敦化市', c: '延边网格4', d: 143, e: 94, f: 49 },
    { key: '6', a: '延边', b: '敦化市', c: '延边网格5', d: 144, e: 96, f: 48 },
    { key: '7', a: '延边', b: '敦化市', c: '延边网格6', d: 145, e: 98, f: 47 },
    { key: '8', a: '延边', b: '敦化市', c: '延边网格7', d: 146, e: 100, f: 46 },
    { key: '9', a: '延边', b: '汪清县', c: '延边网格8', d: 147, e: 102, f: 45 },
    { key: '10', a: '延边', b: '汪清县', c: '延边网格9', d: 148, e: 104, f: 44 },
    { key: '11', a: '延边', b: '汪清县', c: '延边网格10', d: 149, e: 106, f: 43 },
    { key: '12', a: '延边', b: '和龙市', c: '延边网格11', d: 150, e: 108, f: 42 },
    { key: '13', a: '延边', b: '和龙市', c: '延边网格12', d: 151, e: 110, f: 41 },
    { key: '14', a: '延边', b: '和龙市', c: '延边网格13', d: 152, e: 112, f: 40 },
    { key: '15', a: '延边', b: '安图县', c: '延边网格14', d: 153, e: 114, f: 39 },
    { key: '16', a: '延边', b: '安图县', c: '延边网格15', d: 154, e: 116, f: 38 },
    { key: '17', a: '延边', b: '安图县', c: '延边网格16', d: 155, e: 118, f: 37 },
    { key: '18', a: '延边', b: '图们市', c: '延边网格17', d: 156, e: 120, f: 36 },
    { key: '19', a: '延边', b: '图们市', c: '延边网格18', d: 157, e: 122, f: 35 },
    { key: '20', a: '延边', b: '龙井市', c: '延边网格19', d: 158, e: 124, f: 34 },
    { key: '21', a: '延边', b: '龙井市', c: '延边网格20', d: 159, e: 126, f: 33 },
    { key: '22', a: '延边', b: '珲春市', c: '延边网格21', d: 160, e: 128, f: 32 },
    { key: '23', a: '延边', b: '珲春市', c: '延边网格22', d: 161, e: 130, f: 31 },
    { key: '24', a: '延边', b: '珲春市', c: '延边网格23', d: 162, e: 132, f: 30 },
    { key: '25', a: '长春', b: '长春市', c: '长春网格1', d: 101, e: 10, f: 91 },
    { key: '26', a: '长春', b: '长春市', c: '长春网格2', d: 102, e: 12, f: 90 },
    { key: '27', a: '长春', b: '长春市', c: '长春网格3', d: 103, e: 14, f: 89 },
    { key: '28', a: '长春', b: '长春市', c: '长春网格4', d: 104, e: 16, f: 88 },
    { key: '29', a: '长春', b: '双阳区', c: '长春网格5', d: 105, e: 18, f: 87 },
    { key: '30', a: '长春', b: '双阳区', c: '长春网格6', d: 106, e: 20, f: 86 },
    { key: '31', a: '长春', b: '双阳区', c: '长春网格7', d: 107, e: 22, f: 85 },
    { key: '32', a: '长春', b: '双阳区', c: '长春网格8', d: 108, e: 24, f: 84 },
    { key: '33', a: '长春', b: '德惠市', c: '长春网格9', d: 109, e: 26, f: 83 },
    { key: '34', a: '长春', b: '德惠市', c: '长春网格10', d: 110, e: 28, f: 82 },
    { key: '35', a: '长春', b: '德惠市', c: '长春网格11', d: 111, e: 30, f: 81 },
    { key: '36', a: '长春', b: '农安县', c: '长春网格12', d: 112, e: 32, f: 80 },
    { key: '37', a: '长春', b: '农安县', c: '长春网格13', d: 113, e: 34, f: 79 },
    { key: '38', a: '长春', b: '农安县', c: '长春网格14', d: 114, e: 36, f: 78 },
    { key: '39', a: '长春', b: '九台区', c: '长春网格15', d: 115, e: 38, f: 77 },
    { key: '40', a: '长春', b: '九台区', c: '长春网格16', d: 116, e: 40, f: 76 },
    { key: '41', a: '长春', b: '九台区', c: '长春网格17', d: 117, e: 42, f: 75 },
    { key: '42', a: '长春', b: '九台区', c: '长春网格18', d: 118, e: 44, f: 74 },
    { key: '43', a: '长春', b: '榆树市', c: '长春网格19', d: 119, e: 46, f: 73 },
    { key: '44', a: '长春', b: '榆树市', c: '长春网格20', d: 120, e: 48, f: 72 },
    { key: '45', a: '长春', b: '榆树市', c: '长春网格21', d: 121, e: 50, f: 71 },
    { key: '46', a: '吉林', b: '吉林市', c: '吉林网格1', d: 122, e: 52, f: 70 },
    { key: '47', a: '吉林', b: '吉林市', c: '吉林网格2', d: 123, e: 54, f: 69 },
    { key: '48', a: '吉林', b: '吉林市', c: '吉林网格3', d: 124, e: 56, f: 68 },
    { key: '49', a: '吉林', b: '永吉县', c: '吉林网格4', d: 125, e: 58, f: 67 },
    { key: '50', a: '吉林', b: '永吉县', c: '吉林网格5', d: 126, e: 60, f: 66 },
    { key: '51', a: '吉林', b: '永吉县', c: '吉林网格6', d: 127, e: 62, f: 65 },
    { key: '52', a: '吉林', b: '磐石市', c: '吉林网格7', d: 128, e: 64, f: 64 },
    { key: '53', a: '吉林', b: '磐石市', c: '吉林网格8', d: 129, e: 66, f: 63 },
    { key: '54', a: '吉林', b: '磐石市', c: '吉林网格9', d: 130, e: 68, f: 62 },
    { key: '55', a: '吉林', b: '桦甸市', c: '吉林网格10', d: 131, e: 70, f: 61 },
    { key: '56', a: '吉林', b: '桦甸市', c: '吉林网格11', d: 132, e: 72, f: 60 },
    { key: '57', a: '吉林', b: '桦甸市', c: '吉林网格12', d: 133, e: 74, f: 59 },
    { key: '58', a: '吉林', b: '桦甸市', c: '吉林网格13', d: 134, e: 76, f: 58 },
    { key: '59', a: '吉林', b: '蛟河市', c: '吉林网格14', d: 135, e: 78, f: 57 },
    { key: '60', a: '吉林', b: '蛟河市', c: '吉林网格15', d: 136, e: 80, f: 56 },
    { key: '61', a: '吉林', b: '舒兰市', c: '吉林网格16', d: 137, e: 82, f: 55 },
    { key: '62', a: '吉林', b: '舒兰市', c: '吉林网格17', d: 138, e: 84, f: 54 },
    { key: '63', a: '吉林', b: '舒兰市', c: '吉林网格18', d: 139, e: 86, f: 53 },
  ];
  return (
    <>
      <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
        查询
      </Button>
      <Button
        style={{ marginLeft: '10px' }}
        type="primary"
        onClick={() => setShowFilterButtons(!showFilterButtons)}
      >
        筛选排序
      </Button>

      <Button
        style={{ marginLeft: '10px' }}
        type="primary"
        onClick={() => mainDetailRef.current.open()}
      >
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
        {renderFilterOptions()}

        <Button type="link" onClick={() => setSelectedRegions([])}>
          清空
        </Button>

        <div className="sort-options">
          <label>排序:</label>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrderShow(true)}
            style={{ marginLeft: 10 }}
          >
            <option value="asc">升序</option>
            <option value="desc">降序</option>
          </select>
        </div>
      </Modal>

      <Modal
        open={show}
        onOk={() => {
          setLoading(true);

          setShow(false);
          setTimeout(() => {
            setTableData(chaData);
            setLoading(false);
          }, 2000);
        }}
        onCancel={() => setShow(false)}
      >
        <Form
          name="basic"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 8 }}
          initialValues={{ remember: true }}
          autoComplete="off"
        >
          <Form.Item label="列名" name="z1">
            <Input />
          </Form.Item>
          <Form.Item label="计算规则" name="z2">
            <Select
              options={[
                {
                  value: '运算',
                  label: '运算',
                },
                {
                  value: '公式',
                  label: '公式',
                },
                {
                  value: '函数',
                  label: '函数',
                },
              ]}
            />
          </Form.Item>
          <Form.Item label="表达式" name="z3">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
      <MainDetail tableData={tableData} ref={mainDetailRef} />
    </>
  );
};

export default TableComponent;

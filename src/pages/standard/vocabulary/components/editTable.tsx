import type { InputRef } from 'antd';
import { Button, Form, Input, Popconfirm, Select, Table } from 'antd';
import type { FormInstance } from 'antd/es/form';
import React, {
  useContext,
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from 'react';
import { dataDesensitization } from 'xijs';

const EditableContext = React.createContext<FormInstance<any> | null>(null);

interface Item {
  key: string;
  name: string;
  age: string;
  address: string;
  length: string;
  midu: string;
}

interface EditableRowProps {
  index: number;
}

const EditableRow: React.FC<EditableRowProps> = ({ index, ...props }) => {
  const [form] = Form.useForm();
  return (
    <Form form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </Form>
  );
};

interface EditableCellProps {
  title: React.ReactNode;
  editable: boolean;
  children: React.ReactNode;
  dataIndex: keyof Item;
  record: Item;
  handleSave: (record: Item) => void;
}

const EditableCell: React.FC<EditableCellProps> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<InputRef>(null);
  const form = useContext(EditableContext)!;

  useEffect(() => {
    if (editing) {
      inputRef.current!.focus();
    }
  }, [editing]);

  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({ [dataIndex]: record[dataIndex] });
  };

  const save = async () => {
    try {
      const values = await form.validateFields();

      toggleEdit();
      handleSave({ ...record, ...values });
    } catch (errInfo) {
      console.log('Save failed:', errInfo);
    }
  };

  let childNode = children;

  if (editable) {
    const isAddressColumn = dataIndex === 'address';
    const inputNode = isAddressColumn ? (
      <Select
        ref={inputRef as any}
        onBlur={save}
        style={{ width: '100%' }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            save();
          }
        }}
        options={[
          { value: 'NUMBER', label: 'NUMBER' },
          { value: 'VARCHAR', label: 'VARCHAR' },
          { value: 'CHAR', label: 'CHAR' },
          { value: 'LONG', label: 'LONG' },
          { value: 'BLOB', label: 'BLOB' },
          { value: 'TEXT', label: 'TEXT' },
        ]}
      ></Select>
    ) : (
      <Input style={{ width: '100%' }} ref={inputRef} onPressEnter={save} onBlur={save} />
    );

    childNode = editing ? (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[
          {
            required: true,
            message: `${title} is required.`,
          },
        ]}
      >
        {inputNode}
      </Form.Item>
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{ paddingRight: 24, minHeight: 24 }}
        onClick={toggleEdit}
      >
        {children || <span style={{ opacity: 0.3 }}>点击编辑</span>}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

type EditableTableProps = Parameters<typeof Table>[0];

interface DataType {
  key: React.Key;
  name: string;
  age: string;
  address: string;
  length: string | null;
  midu: string | null;
}

type ColumnTypes = Exclude<EditableTableProps['columns'], undefined>;

const App = forwardRef((props, ref) => {
  const [dataSource, setDataSource] = useState<DataType[]>([]);

  useImperativeHandle(ref, () => ({
    getData: () => {
      return dataSource;
    },
  }));
  const [count, setCount] = useState(2);

  const handleDelete = (key: React.Key) => {
    const newData = dataSource.filter((item) => item.key !== key);
    setDataSource(newData);
  };

  const defaultColumns: (ColumnTypes[number] & { editable?: boolean; dataIndex: string })[] = [
    {
      title: '编码',
      dataIndex: 'a',
      editable: true,
      width: 150,
    },
    {
      title: '名称',
      dataIndex: 'b',
      editable: true,
      width: 150,
    },
    {
      title: '英文名称',
      dataIndex: 'e',
      editable: true,
      width: 150,
    },
    {
      title: '描述',
      dataIndex: 'c',
      editable: true,
      width: 150,
    },

    {
      title: '操作',
      width: 150,
      dataIndex: 'operation',
      render: (_, record: { key: React.Key }) =>
        dataSource.length >= 1 ? (
          <Popconfirm title="确认删除?" onConfirm={() => handleDelete(record.key)}>
            <a>删除</a>
          </Popconfirm>
        ) : null,
    },
  ];

  const handleAdd = () => {
    const newData: DataType = {
      key: count,
      name: '',
      age: '',
      address: '',
      length: '',
      midu: '',
    };
    setDataSource([...dataSource, newData]);
    setCount(count + 1);
  };

  const handleSave = (row: DataType) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    setDataSource(newData);
  };

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const columns = defaultColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: DataType) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });

  return (
    <div>
      <Button onClick={handleAdd} type="primary" style={{ marginBottom: 16 }}>
        点击增加
      </Button>
      <Table
        components={components}
        rowClassName={() => 'editable-row'}
        bordered
        dataSource={dataSource}
        columns={columns as ColumnTypes}
      />
    </div>
  );
});
export default App;

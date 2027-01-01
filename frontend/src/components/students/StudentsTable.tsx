import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { Button, Space, Table, Tag, Typography } from 'antd'
import type { TableProps } from 'antd'
import { Link } from 'react-router'
import type { Student } from '../../types/student.ts'

interface StudentsTableProps {
  students: Student[]
  onEditStudent?: (student: Student) => void
  onDeleteStudent?: (student: Student) => void
}

function StudentsTable({
  students,
  onEditStudent,
  onDeleteStudent,
}: StudentsTableProps) {
  const columns: TableProps<Student>['columns'] = [
    {
      title: 'Student ID',
      dataIndex: 'id',
      key: 'id',
      width: '16%',
      sorter: () => 0,
      sortDirections: ['ascend', 'descend'],
      showSorterTooltip: false,
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: '40%',
      sorter: () => 0,
      sortDirections: ['ascend', 'descend'],
      showSorterTooltip: false,
      render: (name: string) => (
        <Typography.Text strong>{name}</Typography.Text>
      ),
    },
    {
      title: 'Courses',
      dataIndex: 'courses',
      key: 'courses',
      width: '22%',
      render: (courses: string[], record: Student) => {
        if (courses.length === 0) {
          return (
            <Link
              className="students-enroll-link"
              to={`/enrollment?studentId=${record.id}`}
            >
              Enroll in a course
            </Link>
          )
        }

        return (
          <Space size={[6, 6]} wrap>
            {courses.map((course) => (
              <Tag key={course} className="students-course-tag">
                {course}
              </Tag>
            ))}
          </Space>
        )
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      width: '22%',
      render: (_: unknown, record: Student) => (
        <Space size={8} className="students-actions">
          <Button
            icon={<EditOutlined />}
            onClick={() => onEditStudent?.(record)}
          >
            Edit
          </Button>
          {record.hasAttendanceRecords ? (
            <Button icon={<DeleteOutlined />} disabled>
              Delete
            </Button>
          ) : (
            <Button
              danger
              icon={<DeleteOutlined />}
              onClick={() => onDeleteStudent?.(record)}
            >
              Delete
            </Button>
          )}
        </Space>
      ),
    },
  ]

  return (
    <div className="students-table-card">
      <Table<Student>
        rowKey="id"
        columns={columns}
        dataSource={students}
        pagination={false}
        footer={() => (
          <Typography.Text type="secondary">
            A student with attendance records cannot be deleted.
          </Typography.Text>
        )}
      />
    </div>
  )
}

export default StudentsTable

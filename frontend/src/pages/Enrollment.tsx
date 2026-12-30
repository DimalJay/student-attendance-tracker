import { useState } from 'react'
import { Select, Transfer, Typography } from 'antd'
import type { TransferProps } from 'antd'
import './Enrollment.css'

interface CourseOption {
  id: string
  code: string
  name: string
}

interface StudentTransferItem {
  key: string
  studentId: string
  name: string
  label: string
}

const courses: CourseOption[] = [
  { id: 'CS205', code: 'CS205', name: 'Database Systems' },
  { id: 'CS101', code: 'CS101', name: 'Introduction to Programming' },
  { id: 'CS202', code: 'CS202', name: 'Data Structures and Algorithms' },
  { id: 'CS301', code: 'CS301', name: 'Software Engineering' },
]

const students: StudentTransferItem[] = [
  { key: 'S1001', studentId: 'S1001', name: 'Amaya Perera', label: 'S1001 Amaya Perera' },
  { key: 'S1002', studentId: 'S1002', name: 'Dinesh Kumar', label: 'S1002 Dinesh Kumar' },
  { key: 'S1003', studentId: 'S1003', name: 'Fathima Rizna', label: 'S1003 Fathima Rizna' },
  { key: 'S1004', studentId: 'S1004', name: 'Kasun Silva', label: 'S1004 Kasun Silva' },
  { key: 'S1005', studentId: 'S1005', name: 'Nethmi Fernando', label: 'S1005 Nethmi Fernando' },
  { key: 'S1006', studentId: 'S1006', name: 'Ruwan Jayasinghe', label: 'S1006 Ruwan Jayasinghe' },
  { key: 'S1007', studentId: 'S1007', name: 'Sanduni Wijeratne', label: 'S1007 Sanduni Wijeratne' },
  { key: 'S1008', studentId: 'S1008', name: 'Tharindu Bandara', label: 'S1008 Tharindu Bandara' },
  { key: 'S1009', studentId: 'S1009', name: 'Imran Nazeer', label: 'S1009 Imran Nazeer' },
]

const initialEnrollmentsByCourse: Record<string, string[]> = {
  CS205: ['S1001', 'S1002', 'S1003', 'S1004', 'S1005', 'S1006', 'S1007', 'S1008'],
  CS101: ['S1001', 'S1003', 'S1005', 'S1007', 'S1009'],
  CS202: ['S1002', 'S1004', 'S1006'],
  CS301: ['S1001', 'S1002', 'S1005', 'S1008'],
}

const courseSelectOptions = courses.map((course) => ({
  value: course.id,
  label: `${course.code} ${course.name}`,
}))

function Enrollment() {
  const [selectedCourseId, setSelectedCourseId] = useState<string>('CS205')
  const [enrollmentsByCourse, setEnrollmentsByCourse] = useState<Record<string, string[]>>(
    initialEnrollmentsByCourse,
  )
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])

  const targetKeys = enrollmentsByCourse[selectedCourseId] ?? []

  const handleCourseChange = (courseId: string) => {
    setSelectedCourseId(courseId)
    setSelectedKeys([])
  }

  const handleTransferChange: TransferProps<StudentTransferItem>['onChange'] = (nextTargetKeys) => {
    const sortedKeys = nextTargetKeys.map(String).sort()
    setEnrollmentsByCourse((prev) => ({
      ...prev,
      [selectedCourseId]: sortedKeys,
    }))
  }

  const handleSelectChange: TransferProps<StudentTransferItem>['onSelectChange'] = (
    sourceSelectedKeys,
    targetSelectedKeys,
  ) => {
    setSelectedKeys([...sourceSelectedKeys.map(String), ...targetSelectedKeys.map(String)])
  }

  const filterStudentOption: TransferProps<StudentTransferItem>['filterOption'] = (
    inputValue,
    item,
  ) => item.label.toLowerCase().includes(inputValue.trim().toLowerCase())

  return (
    <div className="enrollment-page">
      <Typography.Title>Enrollment</Typography.Title>

      <div className="enrollment-course-field">
        <label className="enrollment-course-label" htmlFor="enrollment-course-select">
          Course
        </label>
        <Select
          id="enrollment-course-select"
          className="enrollment-course-select"
          size="large"
          value={selectedCourseId}
          options={courseSelectOptions}
          onChange={handleCourseChange}
        />
      </div>

      <Typography.Text className="enrollment-helper-text" type="secondary">
        Tick one or more students, then choose Enroll or Remove. Removing a student keeps their past
        attendance.
      </Typography.Text>

      <Transfer<StudentTransferItem>
        className="enrollment-transfer"
        dataSource={students}
        titles={['Not enrolled', 'Enrolled']}
        actions={['Enroll', 'Remove']}
        targetKeys={targetKeys}
        selectedKeys={selectedKeys}
        onChange={handleTransferChange}
        onSelectChange={handleSelectChange}
        showSearch={{ placeholder: 'Name or ID' }}
        filterOption={filterStudentOption}
        render={(item) => item.label}
        locale={{
          itemUnit: 'student',
          itemsUnit: 'students',
          searchPlaceholder: 'Name or ID',
        }}
      />
    </div>
  )
}

export default Enrollment

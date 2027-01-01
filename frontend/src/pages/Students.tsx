import { Input } from 'antd'
import StudentsHeader from '../components/students/StudentsHeader.tsx'
import StudentsTable from '../components/students/StudentsTable.tsx'
import { mockStudents } from '../data/mockStudents.ts'
import './Students.css'

function Students() {
  return (
    <div className="students-page">
      <StudentsHeader />
      <Input.Search
        className="students-search"
        placeholder="Name or ID"
        size="large"
        allowClear
      />
      <StudentsTable students={mockStudents} />
    </div>
  )
}

export default Students

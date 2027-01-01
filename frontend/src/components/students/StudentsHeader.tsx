import { PlusOutlined } from '@ant-design/icons'
import { Button, Typography } from 'antd'

interface StudentsHeaderProps {
  onAddStudent?: () => void
}

function StudentsHeader({ onAddStudent }: StudentsHeaderProps) {
  return (
    <div className="students-header">
      <Typography.Title level={1}>Students</Typography.Title>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        size="large"
        onClick={onAddStudent}
      >
        Add student
      </Button>
    </div>
  )
}

export default StudentsHeader

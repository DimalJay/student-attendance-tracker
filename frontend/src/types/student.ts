export interface Student {
  id: string
  name: string
  courses: string[]
  hasAttendanceRecords: boolean
}

export interface CreateStudentInput {
  id: string
  name: string
}

export interface UpdateStudentInput {
  name: string
}

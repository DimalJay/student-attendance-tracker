import type { Student } from '../types/student.ts'

// Seed records matching the Students page Figma design.
export const mockStudents: Student[] = [
  {
    id: 'S1001',
    name: 'Amaya Perera',
    courses: ['CS101', 'CS205'],
    hasAttendanceRecords: true,
  },
  {
    id: 'S1002',
    name: 'Dinesh Kumara',
    courses: ['CS101', 'CS205'],
    hasAttendanceRecords: true,
  },
  {
    id: 'S1003',
    name: 'Fathima Rizna',
    courses: ['CS101', 'CS205'],
    hasAttendanceRecords: true,
  },
  {
    id: 'S1004',
    name: 'Kasun Silva',
    courses: ['CS101', 'CS205'],
    hasAttendanceRecords: true,
  },
  {
    id: 'S1005',
    name: 'Nethmi Fernando',
    courses: ['CS101', 'CS205'],
    hasAttendanceRecords: true,
  },
  {
    id: 'S1006',
    name: 'Ruwan Jayasinghe',
    courses: ['CS101', 'CS205'],
    hasAttendanceRecords: true,
  },
  {
    id: 'S1007',
    name: 'Sanduni Wijeratne',
    courses: ['CS205'],
    hasAttendanceRecords: true,
  },
  {
    id: 'S1008',
    name: 'Tharindu Bandara',
    courses: ['CS205'],
    hasAttendanceRecords: true,
  },
  {
    id: 'S1009',
    name: 'Imran Nazoor',
    courses: [],
    hasAttendanceRecords: false,
  },
]

import { mockStudents } from '../data/mockStudents.ts'
import {
  createStudentSchema,
  studentListSchema,
  studentSchema,
  updateStudentSchema,
} from '../schemas/studentSchema.ts'
import type {
  CreateStudentInput,
  Student,
  UpdateStudentInput,
} from '../types/student.ts'

const STORAGE_KEY = 'attendance-tracker:students:v1'
const SIMULATED_DELAY_MS = 250

export class StudentsApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'StudentsApiError'
    this.status = status
  }
}

let inMemoryFallback: Student[] = cloneStudents(mockStudents)

function cloneStudents(students: Student[]): Student[] {
  return students.map((student) => ({
    ...student,
    courses: [...student.courses],
  }))
}

function delay(ms = SIMULATED_DELAY_MS): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

function readStore(): Student[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const seeded = cloneStudents(mockStudents)
      writeStore(seeded)
      return seeded
    }

    const parsed = studentListSchema.safeParse(JSON.parse(raw))
    if (!parsed.success) {
      const seeded = cloneStudents(mockStudents)
      writeStore(seeded)
      return seeded
    }

    return parsed.data
  } catch {
    return cloneStudents(inMemoryFallback)
  }
}

function writeStore(students: Student[]): void {
  inMemoryFallback = cloneStudents(students)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
  } catch {
    // Ignore storage quota or privacy mode errors; in-memory store stays in sync.
  }
}

export async function listStudents(search?: string): Promise<Student[]> {
  await delay()
  const students = readStore()
  const query = search?.trim().toLowerCase() ?? ''

  const filtered = query
    ? students.filter(
        (student) =>
          student.id.toLowerCase().includes(query) ||
          student.name.toLowerCase().includes(query),
      )
    : students

  return studentListSchema.parse(filtered)
}

export async function createStudent(
  input: CreateStudentInput,
): Promise<Student> {
  await delay()
  const validated = createStudentSchema.parse(input)
  const students = readStore()

  const exists = students.some(
    (student) => student.id.toLowerCase() === validated.id.toLowerCase(),
  )
  if (exists) {
    throw new StudentsApiError(
      `A student with ID "${validated.id}" already exists.`,
      409,
    )
  }

  const newStudent = studentSchema.parse({
    id: validated.id,
    name: validated.name,
    courses: [],
    hasAttendanceRecords: false,
  })

  writeStore([...students, newStudent])
  return newStudent
}

export async function updateStudent(
  id: string,
  input: UpdateStudentInput,
): Promise<Student> {
  await delay()
  const validated = updateStudentSchema.parse(input)
  const students = readStore()

  const index = students.findIndex(
    (student) => student.id.toLowerCase() === id.trim().toLowerCase(),
  )
  if (index === -1) {
    throw new StudentsApiError(`Student "${id}" was not found.`, 404)
  }

  const updated = studentSchema.parse({
    ...students[index],
    name: validated.name,
  })

  const next = [...students]
  next[index] = updated
  writeStore(next)
  return updated
}

export async function deleteStudent(id: string): Promise<void> {
  await delay()
  const students = readStore()

  const target = students.find(
    (student) => student.id.toLowerCase() === id.trim().toLowerCase(),
  )
  if (!target) {
    throw new StudentsApiError(`Student "${id}" was not found.`, 404)
  }

  if (target.hasAttendanceRecords) {
    throw new StudentsApiError(
      'A student with attendance records cannot be deleted.',
      409,
    )
  }

  writeStore(students.filter((student) => student.id !== target.id))
}

export function resetMockStudents(): void {
  writeStore(cloneStudents(mockStudents))
}

import { z } from 'zod'

export const studentIdSchema = z
  .string()
  .trim()
  .min(1, 'Student ID is required')
  .regex(
    /^S\d{4,}$/i,
    'Student ID must start with "S" followed by at least 4 digits (e.g. S1010)',
  )
  .transform((value) => value.toUpperCase())

export const studentNameSchema = z
  .string()
  .trim()
  .min(2, 'Name must be at least 2 characters')
  .max(100, 'Name must be 100 characters or fewer')

export const createStudentSchema = z.object({
  id: studentIdSchema,
  name: studentNameSchema,
})

export const updateStudentSchema = z.object({
  name: studentNameSchema,
})

export const studentSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  courses: z.array(z.string()),
  hasAttendanceRecords: z.boolean(),
})

export const studentListSchema = z.array(studentSchema)

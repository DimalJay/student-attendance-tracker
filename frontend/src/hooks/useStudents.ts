import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import {
  createStudent,
  deleteStudent,
  listStudents,
  updateStudent,
} from '../api/studentsApi.ts'
import type {
  CreateStudentInput,
  UpdateStudentInput,
} from '../types/student.ts'

export const studentKeys = {
  all: ['students'] as const,
  lists: () => [...studentKeys.all, 'list'] as const,
  list: (search?: string) =>
    [...studentKeys.lists(), { search: search?.trim() ?? '' }] as const,
}

export function useStudents(search?: string) {
  return useQuery({
    queryKey: studentKeys.list(search),
    queryFn: () => listStudents(search),
    placeholderData: keepPreviousData,
  })
}

export function useCreateStudent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (input: CreateStudentInput) => createStudent(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: studentKeys.all })
    },
  })
}

export function useUpdateStudent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateStudentInput }) =>
      updateStudent(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: studentKeys.all })
    },
  })
}

export function useDeleteStudent() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteStudent(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: studentKeys.all })
    },
  })
}

import { Navigate, Route, Routes } from 'react-router'
import AppLayout from './layouts/AppLayout.tsx'
import Courses from './pages/Courses.tsx'
import Enrollment from './pages/Enrollment.tsx'
import MakeAttendance from './pages/MakeAttendance.tsx'
import Students from './pages/Students.tsx'
import ViewAttendance from './pages/ViewAttendance.tsx'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="make-attendance" element={<MakeAttendance />} />
        <Route path="view-attendance" element={<ViewAttendance />} />
        <Route path="courses" element={<Courses />} />
        <Route path="students" element={<Students />} />
        <Route path="enrollment" element={<Enrollment />} />
      </Route>
      <Route path="*" element={<Navigate to="/make-attendance" replace />} />
    </Routes>
  )
}

export default App

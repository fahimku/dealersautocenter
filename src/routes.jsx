import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Form from './pages/Form'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/form" element={<Form />} />
    </Routes>
  )
}

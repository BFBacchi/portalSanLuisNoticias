import { Outlet } from 'react-router-dom'
import AdminHeader from '../components/admin/AdminHeader'

function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminHeader />
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout

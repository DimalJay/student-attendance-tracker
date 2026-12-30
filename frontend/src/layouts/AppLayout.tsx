import {
  BookOutlined,
  CheckSquareOutlined,
  SwapOutlined,
  TableOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import { Layout, Menu } from 'antd'
import type { MenuProps } from 'antd'
import { NavLink, Outlet, useLocation } from 'react-router'
import './AppLayout.css'

const menuItems: MenuProps['items'] = [
  {
    key: 'make-attendance',
    icon: <CheckSquareOutlined />,
    label: <NavLink to="/make-attendance">Make attendance</NavLink>,
  },
  {
    key: 'view-attendance',
    icon: <TableOutlined />,
    label: <NavLink to="/view-attendance">View attendance</NavLink>,
  },
  {
    key: 'courses',
    icon: <BookOutlined />,
    label: <NavLink to="/courses">Courses</NavLink>,
  },
  {
    key: 'students',
    icon: <TeamOutlined />,
    label: <NavLink to="/students">Students</NavLink>,
  },
  {
    key: 'enrollment',
    icon: <SwapOutlined />,
    label: <NavLink to="/enrollment">Enrollment</NavLink>,
  },
]

function AppLayout() {
  const { pathname } = useLocation()
  const currentPage = pathname.split('/')[1]

  return (
    <Layout className="app-layout" hasSider>
      <Layout.Sider className="side-menu" theme="light" width={232}>
        <div className="side-menu-brand">Attendance Tracker</div>
        <nav aria-label="Main">
          <Menu mode="inline" items={menuItems} selectedKeys={[currentPage]} />
        </nav>
      </Layout.Sider>
      <Layout.Content className="page">
        <Outlet />
      </Layout.Content>
    </Layout>
  )
}

export default AppLayout

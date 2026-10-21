import {Outlet} from "react-router";

const AdminLayout = () => {
  return (
    <div className="bg-purple-400">
      <Outlet/>
    </div>
  )
}

export default AdminLayout

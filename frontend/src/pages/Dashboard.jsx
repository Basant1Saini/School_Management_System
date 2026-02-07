import { useSelector } from 'react-redux';
import { FaUserGraduate, FaChalkboardTeacher, FaClipboardCheck, FaChartLine } from 'react-icons/fa';

function Dashboard() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Welcome, {user?.name}!</h1>
      <p className="text-gray-600 mb-8">Role: {user?.role}</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Students</p>
              <p className="text-3xl font-bold">250</p>
            </div>
            <FaUserGraduate className="text-4xl text-blue-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Teachers</p>
              <p className="text-3xl font-bold">45</p>
            </div>
            <FaChalkboardTeacher className="text-4xl text-green-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Attendance Today</p>
              <p className="text-3xl font-bold">92%</p>
            </div>
            <FaClipboardCheck className="text-4xl text-purple-600" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Performance</p>
              <p className="text-3xl font-bold">85%</p>
            </div>
            <FaChartLine className="text-4xl text-yellow-600" />
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Recent Activities</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-600 pl-4 py-2">
            <p className="font-semibold">New student enrolled</p>
            <p className="text-sm text-gray-600">2 hours ago</p>
          </div>
          <div className="border-l-4 border-green-600 pl-4 py-2">
            <p className="font-semibold">Attendance marked for Class 10-A</p>
            <p className="text-sm text-gray-600">4 hours ago</p>
          </div>
          <div className="border-l-4 border-purple-600 pl-4 py-2">
            <p className="font-semibold">Grades updated for Mathematics</p>
            <p className="text-sm text-gray-600">1 day ago</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

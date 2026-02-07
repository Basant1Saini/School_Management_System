import { Link } from 'react-router-dom';
import { FaUserGraduate, FaChalkboardTeacher, FaClipboardList, FaTrophy } from 'react-icons/fa';

function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          School Management System
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Streamline your school operations with our comprehensive management solution
        </p>
        <Link to="/register" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700">
          Get Started
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <FaUserGraduate className="text-5xl text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Student Management</h3>
          <p className="text-gray-600">Manage student records, enrollment, and academic progress</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <FaChalkboardTeacher className="text-5xl text-green-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Teacher Management</h3>
          <p className="text-gray-600">Handle teacher assignments, schedules, and performance</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <FaClipboardList className="text-5xl text-purple-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Attendance & Grades</h3>
          <p className="text-gray-600">Track attendance and manage student grades efficiently</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <FaTrophy className="text-5xl text-yellow-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Events & Competitions</h3>
          <p className="text-gray-600">Organize tournaments, competitions, and activities</p>
        </div>
      </div>
    </div>
  );
}

export default Home;

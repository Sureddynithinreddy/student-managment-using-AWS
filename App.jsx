import React, { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import { fetchStudents, addStudent, updateStudent, deleteStudent, getStudentById } from "./api";

export default function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [studentIdToRead, setStudentIdToRead] = useState("");
  const [foundStudent, setFoundStudent] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const data = await fetchStudents();
      setStudents(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      alert("Failed to load students (check API_URL).");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSave(student) {
    try {
      if (editing) {
        await updateStudent(student.studentId, student);
        alert("Student updated successfully!");
      } else {
        await addStudent(student);
        alert("Student added successfully!");
      }
      setEditing(null);
      load();
    } catch (e) {
      console.error(e);
      alert("Save failed");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete student?")) return;
    try {
      await deleteStudent(id);
      alert("Student deleted successfully!");
      load();
    } catch (e) {
      console.error(e);
      alert("Delete failed");
    }
  }

  async function handleReadById() {
    if (!studentIdToRead.trim()) {
      alert("Please enter a student ID");
      return;
    }

    try {
      const data = await getStudentById(studentIdToRead);
      if (data && Object.keys(data).length > 0) {
        setFoundStudent(data);
      } else {
        setFoundStudent(null);
        alert("No student found with that ID");
      }
    } catch (e) {
      console.error(e);
      alert("Error fetching student");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 from-indigo-50 via-white to-purple-50 flex flex-col justify-between">
      <div className="max-w-5xl mx-auto space-y-10 p-8 w-full">
        <h1 className="text-4xl font-extrabold text-center text-black drop-shadow-sm">
          🎓 Student Management Dashboard
        </h1>

        {/* Form */}
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
          <StudentForm
            onSave={handleSave}
            editingStudent={editing}
            onCancel={() => setEditing(null)}
          />
        </div>

        {/* Read by ID Section */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            🔍 Find Student by ID
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={studentIdToRead}
              onChange={(e) => setStudentIdToRead(e.target.value)}
              placeholder="Enter Student ID"
              className="flex-1 border border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-lg p-2.5 shadow-sm transition-all"
            />
            <button
              onClick={handleReadById}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Search
            </button>
          </div>

          {foundStudent && (
            <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-5 text-gray-700 shadow-sm">
              <h3 className="text-lg font-semibold text-indigo-700 mb-3">Student Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2">
                <p><strong>ID:</strong> {foundStudent.studentId}</p>
                <p><strong>Name:</strong> {foundStudent.name}</p>
                <p><strong>Age:</strong> {foundStudent.age}</p>
                <p><strong>Email:</strong> {foundStudent.email}</p>
              </div>
            </div>
          )}
        </div>

        {/* Student List */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
            <h2 className="text-2xl font-semibold text-gray-800">📋 All Students</h2>
            <button
              onClick={load}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              {loading ? "Loading..." : "🔄 Refresh"}
            </button>
          </div>

          <StudentList
            students={students}
            onEdit={(s) => setEditing(s)}
            onDelete={handleDelete}
          />
        </div>
      </div>

      {/* 🌟 Footer Section */}
      <footer className="bg-blue-300 from-indigo-600 to-purple-600 text-black py-6 mt-10">
        <div className="max-w-5xl mx-auto px-6 text-center space-y-3">
          <p className="text-lg font-semibold"> Student Management System</p>
          <p className="text-sm text-grey-700">
            Built using <strong>React (Frontend)</strong> and <strong>AWS Services</strong> — including <strong>Lambda, API Gateway, S3,</strong> and <strong>DynamoDB</strong>.
          </p>

          <div className="border-t border-indigo-400 my-3"></div>

          <p className="text-sm">
            Developed by <span className="font-semibold">Nithin Reddy</span> 👨‍💻
          </p>
          <p className="text-sm">
            📞 <a href="tel:+919032094609" className="underline hover:text-indigo-200">9032094609</a> &nbsp; | &nbsp;
            ✉️ <a href="mailto:nithinsureddy2005@gmail.com" className="underline hover:text-indigo-200">nithinsureddy2005@gmail.com</a>
          </p>
          <p className="text-xs text-grey-700 mt-2">© {new Date().getFullYear()} All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

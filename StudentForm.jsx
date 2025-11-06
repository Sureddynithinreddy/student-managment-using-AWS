import React, { useState, useEffect } from "react";

export default function StudentForm({ onSave, editingStudent, onCancel }) {
  const [student, setStudent] = useState({
    studentId: "",
    name: "",
    age: "",
    email: ""
  });

  useEffect(() => {
    if (editingStudent) setStudent(editingStudent);
    else setStudent({ studentId: "", name: "", age: "", email: "" });
  }, [editingStudent]);

  function handleChange(e) {
    const { name, value } = e.target;
    setStudent((s) => ({ ...s, [name]: value }));
  }

  function submit(e) {
    e.preventDefault();

    if (!student.studentId || !student.name) {
      alert("Id and name required");
      return;
    }
    console.log("Student to send:", student);

    onSave(student);
  }

  return (
    <form
      onSubmit={submit}
      className="p-6 bg-white rounded-2xl shadow-md border border-gray-100 transition-all duration-300"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Student ID */}
        <input
          name="studentId"
          value={student.studentId}
          onChange={handleChange}
          placeholder="Student ID"
          className="p-3 border rounded-lg transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg focus:border-indigo-500 focus:ring focus:ring-indigo-200 outline-none"
          disabled={!!editingStudent}
        />

        {/* Name */}
        <input
          name="name"
          value={student.name}
          onChange={handleChange}
          placeholder="Name"
          className="p-3 border rounded-lg col-span-2 transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg focus:border-indigo-500 focus:ring focus:ring-indigo-200 outline-none"
        />

        {/* Age */}
        <input
          name="age"
          value={student.age}
          onChange={handleChange}
          placeholder="Age"
          className="p-3 border rounded-lg transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg focus:border-indigo-500 focus:ring focus:ring-indigo-200 outline-none"
        />

        {/* Email */}
        <input
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="Email"
          className="p-3 border rounded-lg col-span-3 transition-all duration-300 shadow-sm hover:shadow-md focus:shadow-lg focus:border-indigo-500 focus:ring focus:ring-indigo-200 outline-none"
        />

        {/* Buttons */}
        <div className="flex gap-3 mt-3">
          <button
            className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Save
          </button>

          {editingStudent && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2.5 bg-gray-800 text-white rounded-lg shadow-md hover:shadow-lg hover:bg-gray-900 transition-all duration-300"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

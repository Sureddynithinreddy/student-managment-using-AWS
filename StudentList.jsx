import React from "react";

export default function StudentList({ students, onEdit, onDelete }) {
  return (
    <div className="mt-4 bg-white rounded shadow p-4">
      <table className="w-full table-auto">
        <thead>
          <tr className="text-left">
            <th className="p-2">ID</th><th>Name</th><th>Age</th><th>Email</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 && <tr><td colSpan="5" className="p-4">No students found</td></tr>}
          {students.map(s => (
            <tr key={s.studentId} className="border-t">
              <td className="p-2">{s.studentId}</td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.email}</td>
              <td className="p-2">
                <button onClick={() => onEdit(s)} className="mr-2 px-3 py-1 border rounded bg-blue-300">Edit</button>
                <button onClick={() => onDelete(s.studentId)} className="px-3 py-1 border rounded bg-black text-white">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

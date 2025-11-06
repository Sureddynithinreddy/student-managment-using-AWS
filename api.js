// src/api.js
// Replace API_BASE with your deployed API Gateway base URL when available.
// For local mocking, leave as http://localhost:3001
export const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3001";


export async function fetchStudents() {
  const res = await fetch(`${API_BASE}/students`);
  return res.json();
}

export async function getStudentById(studentId) {
  const res = await fetch(`${API_BASE}/students/${studentId}`);
  return res.json();
}

export async function addStudent(student) {
  const res = await fetch(`${API_BASE}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  return res.json();
}

export async function updateStudent(studentId, data) {
  const res = await fetch(`${API_BASE}/students/${studentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteStudent(studentId) {
  const res = await fetch(`${API_BASE}/students/${studentId}`, {
    method: "DELETE",
  });
  return res.json();
}

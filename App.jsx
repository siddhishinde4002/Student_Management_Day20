import { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentApi";

const emptyForm = { fullName: "", email: "", city: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadStudents() {
    setLoading(true);
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    try {
      if (editingId !== null) {
        await updateStudent(editingId, form);
        setMessage("Student updated.");
      } else {
        await createStudent(form);
        setMessage("Student added.");
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadStudents();
    } catch (err) {
      setMessage(err.message);
    }
  }

  function startEdit(student) {
    setEditingId(student.studentId);
    setForm({
      fullName: student.fullName ?? "",
      email: student.email ?? "",
      city: student.city ?? "",
    });
  }

  async function handleDelete(id) {
    setMessage("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted.");
      await loadStudents();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        color: "#111827",
        padding: "2rem 1rem",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <h1 style={{ marginBottom: "0.25rem" }}>Student Management</h1>
        <p style={{ marginTop: 0, color: "#4b5563" }}>
          React + Spring Boot + MySQL CRUD
        </p>

        {message && (
          <div
            style={{
              padding: "10px 14px",
              marginBottom: "1rem",
              backgroundColor: "#f3f4f6",
              border: "1px solid #d1d5db",
              borderRadius: 6,
            }}
          >
            {message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 10,
            marginBottom: "1.5rem",
          }}
        >
          <input
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            required
            style={{ padding: 8, border: "1px solid #cbd5e1", borderRadius: 6 }}
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            style={{ padding: 8, border: "1px solid #cbd5e1", borderRadius: 6 }}
          />
          <input
            placeholder="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            required
            style={{ padding: 8, border: "1px solid #cbd5e1", borderRadius: 6 }}
          />
          <div style={{ gridColumn: "1 / -1", display: "flex", gap: 8 }}>
            <button
              type="submit"
              style={{
                padding: "8px 16px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              {editingId !== null ? "Update Student" : "Add Student"}
            </button>
            {editingId !== null && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                style={{
                  padding: "8px 14px",
                  backgroundColor: "#f3f4f6",
                  color: "#111827",
                  border: "1px solid #cbd5e1",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {loading ? (
          <p>Loading students...</p>
        ) : (
          <table
            width="100%"
            cellPadding="10"
            style={{
              borderCollapse: "collapse",
              border: "1px solid #e5e7eb",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f9fafb", textAlign: "left" }}>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>City</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", color: "#6b7280" }}>
                    No students found.
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr key={s.studentId} style={{ borderTop: "1px solid #e5e7eb" }}>
                    <td>{s.studentId}</td>
                    <td>{s.fullName}</td>
                    <td>{s.email}</td>
                    <td>{s.city}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => startEdit(s)}
                        style={{ marginRight: 6, padding: "4px 10px", cursor: "pointer" }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(s.studentId)}
                        style={{ padding: "4px 10px", cursor: "pointer" }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}

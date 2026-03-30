import { useState, useEffect } from "react";

function CrudApp() {
  const BASE_URL = "http://localhost:8000/page";
  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    dob: "",
    gender: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(`${BASE_URL}`);
      const json = await res.json();
      setData(json);
    })();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId === null) {
      await fetch(`${BASE_URL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch(`${BASE_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditId(null);
    }

    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      dob: "",
      gender: "",
    });

    const res = await fetch(`${BASE_URL}`);
    const json = await res.json();
    setData(json);
  };

  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const handleDelete = async () => {
    await fetch(`${BASE_URL}/${deleteId}`, { method: "DELETE" });

    setShowConfirm(false);
    setDeleteId(null);

    const res = await fetch(`${BASE_URL}`);
    const json = await res.json();
    setData(json);
  };

  const handleEdit = (user) => {
    setEditId(user._id);

    setEditId(user._id);
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      address: user.address || "",
      dob: user.dob || "",
      gender: user.gender || "",
    });
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #141e30, #243b55)",
      padding: "40px 0",
      fontFamily: "Inter, sans-serif",
    },

    container: {
      width: "80%",
      margin: "auto",
    },

    title: {
      textAlign: "center",
      color: "#fff",
      fontSize: "34px",
      marginBottom: "30px",
      fontWeight: "700",
    },

    glass: {
      background: "rgba(255,255,255,0.15)",
      backdropFilter: "blur(12px)",
      borderRadius: "16px",
      padding: "25px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
      marginBottom: "30px",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "15px",
    },

    input: {
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      outline: "none",
      background: "rgba(255,255,255,0.8)",
    },

    button: {
      marginTop: "15px",
      width: "100%",
      padding: "14px",
      borderRadius: "10px",
      border: "none",
      background: "#6f00ff",
      color: "#fff",
      fontWeight: "600",
      cursor: "pointer",
    },

    table: {
      width: "100%",
      borderCollapse: "collapse",
      color: "#fff",
    },

    th: {
      padding: "12px",
      borderBottom: "1px solid rgba(255,255,255,0.3)",
    },

    td: {
      padding: "12px",
      textAlign: "center",
    },

    actionBtn: {
      padding: "6px 10px",
      border: "none",
      borderRadius: "6px",
      margin: "0 4px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>CRUD Application</h1>

        {/* FORM */}
        <form onSubmit={handleSubmit} style={styles.glass}>
          <div style={styles.grid}>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              style={styles.input}
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              style={styles.input}
            />
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone"
              style={styles.input}
            />
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              style={styles.input}
            />
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              style={styles.input}
            />

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="">Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <button style={styles.button}>
            {editId ? "Update User" : "Add User"}
          </button>
        </form>

        {/* TABLE */}
        <div style={styles.glass}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Phone</th>
                <th style={styles.th}>DOB</th>
                <th style={styles.th}>Gender</th>
                <th style={styles.th}>Address</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((user) => (
                <tr key={user._id}>
                  <td style={styles.td}>{user.name}</td>
                  <td style={styles.td}>{user.email}</td>
                  <td style={styles.td}>{user.phone}</td>
                  <td style={styles.td}>
                    {new Date(user.dob).toLocaleDateString("en-IN")}
                  </td>
                  <td style={styles.td}>{user.gender}</td>
                  <td style={styles.td}>{user.address}</td>
                  <td style={styles.td}>
                    <button
                      onClick={() => handleEdit(user)}
                      style={{ ...styles.actionBtn, background: "#facc15" }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        setDeleteId(user._id);
                        setShowConfirm(true);
                      }}
                      style={{
                        ...styles.actionBtn,
                        background: "#ef4444",
                        color: "#fff",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showConfirm && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              width: "300px",
            }}
          >
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this user?</p>

            <button
              onClick={handleDelete}
              style={{
                marginRight: "10px",
                padding: "8px 12px",
                background: "#ef4444",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
              }}
            >
              Yes, Delete
            </button>

            <button
              onClick={() => setShowConfirm(false)}
              style={{
                padding: "8px 12px",
                background: "#ccc",
                border: "none",
                borderRadius: "6px",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CrudApp;

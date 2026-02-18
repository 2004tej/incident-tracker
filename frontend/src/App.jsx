import { useEffect, useState } from "react";
import api from "./api/incidentApi";

function App() {
  const [incidents, setIncidents] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get(
        `/incidents?page=${page}&search=${search}&severity=${severity}&status=${status}`
      );

      setIncidents(res.data.incidents);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch incidents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  const delay = setTimeout(() => {
    fetchIncidents();
  }, 400);

  return () => clearTimeout(delay);
}, [page, search, severity, status]);


  const updateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/incidents/${id}`, { status: newStatus });
      fetchIncidents();
      setSelected(null);
    } catch {
      alert("Status update failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Incident Tracker</h2>

      {/* 🔍 SEARCH */}
      <input
        placeholder="Search title..."
        value={search}
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
      />

      {/* 🎛 SEVERITY FILTER */}
      <select
        value={severity}
        onChange={(e) => {
          setPage(1);
          setSeverity(e.target.value);
        }}
      >
        <option value="">All Severity</option>
        <option value="SEV1">SEV1</option>
        <option value="SEV2">SEV2</option>
        <option value="SEV3">SEV3</option>
        <option value="SEV4">SEV4</option>
      </select>

      {/* 📌 STATUS FILTER */}
      <select
        value={status}
        onChange={(e) => {
          setPage(1);
          setStatus(e.target.value);
        }}
      >
        <option value="">All Status</option>
        <option value="OPEN">OPEN</option>
        <option value="MITIGATED">MITIGATED</option>
        <option value="RESOLVED">RESOLVED</option>
      </select>

      <br />
      <br />

      {/* ❌ ERROR */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* ⏳ LOADING */}
      {loading ? (
  <p>Loading...</p>
) : incidents.length === 0 ? (
  <p>No incidents found</p>
) : (

        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Title</th>
              <th>Service</th>
              <th>Severity</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {incidents.map((item) => (
              <tr key={item.id} onClick={() => setSelected(item)}>
                <td>{item.title}</td>
                <td>{item.service}</td>
                <td>{item.severity}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <br />

      {/* 📄 PAGINATION */}
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>

      <span style={{ margin: "0 10px" }}>Page {page}</span>

      <button onClick={() => setPage(page + 1)}>Next</button>

      {/* 📄 DETAIL VIEW */}
      {selected && (
        <div style={{ marginTop: 20, border: "1px solid gray", padding: 10 }}>
          <h3>{selected.title}</h3>
          <p>Service: {selected.service}</p>
          <p>Severity: {selected.severity}</p>
          <p>Status: {selected.status}</p>

          <select
            onChange={(e) => updateStatus(selected.id, e.target.value)}
          >
            <option>Update Status</option>
            <option value="OPEN">OPEN</option>
            <option value="MITIGATED">MITIGATED</option>
            <option value="RESOLVED">RESOLVED</option>
          </select>
        </div>
      )}

      <CreateIncident refresh={fetchIncidents} />
    </div>
  );
}

function CreateIncident({ refresh }) {
  const [title, setTitle] = useState("");

  const createIncident = async () => {
    if (!title) return alert("Title required");

    try {
      await api.post("/incidents", {
        title,
        service: "Payments",
        severity: "SEV1",
      });

      setTitle("");
      refresh();
    } catch {
      alert("Create failed");
    }
  };

  return (
    <div style={{ marginTop: 30 }}>
      <h3>Create Incident</h3>

      <input
        placeholder="Incident title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={createIncident}>Create</button>
    </div>
  );
}

export default App;

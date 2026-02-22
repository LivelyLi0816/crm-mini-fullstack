import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [clients, setClients] = useState([]);
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");

  const fetchClients = async () => {
    const res = await axios.get("http://localhost:4000/clients");
    setClients(res.data);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const createClient = async () => {
    if (!name || !industry) return alert("Fill all fields");

    await axios.post("http://localhost:4000/clients", {
      name,
      industry,
    });

    setName("");
    setIndustry("");
    fetchClients();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>CRM Mini</h1>

      <h3>Create Client</h3>
      <input
        placeholder="Client name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Industry"
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
      />
      <button onClick={createClient}>Add</button>

      <h3 style={{ marginTop: 30 }}>Client List</h3>
      {clients.map((c) => (
        <div key={c.id} style={{ marginBottom: 10 }}>
          <strong>{c.name}</strong> — {c.industry}
        </div>
      ))}
    </div>
  );
}

export default App;

import { getScholarships, saveScholarships, getApps, saveApps } from "./storage";

export default function Admin({ setPage }) {
  const addScholarship = () => {
    const name = prompt("Enter Scholarship Name:");
    const deadline = prompt("Enter Deadline (YYYY-MM-DD):");
    if (!name || !deadline) return alert("Enter valid data!");
    
    const data = getScholarships();
    data.push({ name, deadline });
    saveScholarships(data);
    alert("Added Successfully!");
  };

  const updateStatus = (index) => {
    const status = prompt("Enter Status (Approved/Rejected/Pending):");
    const apps = getApps();
    apps[index].status = status;
    saveApps(apps);
  };

  const apps = getApps();

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <button onClick={addScholarship}>Add Scholarship</button>
      <button onClick={() => setPage("home")}>Logout</button>

      <h3>Applications</h3>
      <table border="1">
        <thead>
          <tr><th>Scholarship</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {apps.map((app, i) => (
            <tr key={i}>
              <td>{app.scholarship}</td>
              <td>{app.status}</td>
              <td><button onClick={() => updateStatus(i)}>Update</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
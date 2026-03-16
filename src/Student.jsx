import { getScholarships, getApps, saveApps } from "./storage";

export default function Student({ setPage }) {
  const applyScholarship = (name) => {
    const apps = getApps();
    apps.push({ scholarship: name, status: "Pending" });
    saveApps(apps);
    alert("Application Submitted!");
  };

  const scholarships = getScholarships();
  const apps = getApps();

  return (
    <div className="container">
      <h2>Student Portal</h2>
      <button onClick={() => setPage("home")}>Logout</button>

      <h3>Available Scholarships</h3>
      <table border="1">
        <thead>
          <tr><th>Name</th><th>Deadline</th><th>Apply</th></tr>
        </thead>
        <tbody>
          {scholarships.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.deadline}</td>
              <td><button onClick={() => applyScholarship(s.name)}>Apply</button></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>My Applications</h3>
      <table border="1">
        <thead>
          <tr><th>Scholarship</th><th>Status</th></tr>
        </thead>
        <tbody>
          {apps.map((app, i) => (
            <tr key={i}>
              <td>{app.scholarship}</td>
              <td>{app.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
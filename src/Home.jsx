export default function Home({ setPage }) {
  return (
    <div className="container">
      <h1>Scholarship Management System</h1>
      <button onClick={() => setPage("student")}>Login as Student</button>
      <button onClick={() => setPage("admin")}>Login as Admin</button>
    </div>
  );
}

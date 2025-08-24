import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const API_BASE = "https://intern-house-be.vercel.app";

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API_BASE}/api/jobs`);
      if (!res.ok) throw new Error("Failed to fetch jobs");
      const data = await res.json();
      setJobs(data);
    } catch (e) {
      console.error(e);
      setError(e.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const filtered = jobs.filter((j) =>
    j.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!confirm("Delete this job?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/jobs/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete job");
      setJobs((prev) => prev.filter((j) => j._id !== id));
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="container my-4">
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search by job title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <h3 className="mb-4">All Jobs</h3>

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {error && !loading && <p className="text-danger">{error}</p>}

      <div className="row g-4">
        {filtered.map((job) => (
          <div key={job._id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{job.title}</h5>
                <p className="card-text">
                  <strong>Company name:</strong> {job.company} <br />
                  <strong>Location:</strong> {job.location} <br />
                  <strong>Job Type:</strong> {job.type}
                </p>
                <div className="d-flex gap-2">
                  <NavLink
                    to={`/jobs/${job._id}`}
                    className="btn btn-primary btn-sm"
                  >
                    See Details
                  </NavLink>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(job._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {!loading && !error && filtered.length === 0 && (
          <p className="text-muted">No jobs found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;

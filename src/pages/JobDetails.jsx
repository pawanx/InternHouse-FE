import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const API = axios.create({
  baseURL: "https://intern-house-be.vercel.app/api",
});

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔹 Fetch job by ID
  const fetchJob = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await API.get(`/jobs/${id}`);
      setJob(data);
    } catch (e) {
      setError(e.response?.data?.message || "Failed to fetch job details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <div className="container text-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-5">
        <h3 className="text-danger">{error}</h3>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container my-5">
        <h3 className="text-danger">Job not found</h3>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4">{job.title}</h2>
      <div className="card p-4 shadow-sm">
        <p>
          <strong>Company Name:</strong> {job.company}
        </p>
        <p>
          <strong>Location:</strong> {job.location}
        </p>
        {job.salary && (
          <p>
            <strong>Salary:</strong> {job.salary}
          </p>
        )}
        <p>
          <strong>Job Type:</strong> {job.type}
        </p>
        <p>
          <strong>Description:</strong> {job.description}
        </p>
        {job.qualifications && job.qualifications.length > 0 && (
          <>
            <p>
              <strong>Qualifications:</strong>
            </p>
            <ul>
              {job.qualifications.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
};

export default JobDetails;

import { useState } from 'react';

function ApplicationCard({ application, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    company: application.company,
    role: application.role,
    status: application.status,
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSave() {
    onUpdate(application.id, formData);
    setIsEditing(false);
  }

  return (
    <div className="card">
      {isEditing ? (
        <form>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
          />
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
          />
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="applied">Applied</option>
            <option value="screening">Screening</option>
            <option value="interview">Interview</option>
            <option value="offer">Offer</option>
            <option value="rejected">Rejected</option>
          </select>
          <button type="button" onClick={handleSave}>
            Save
          </button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <div>
          <p>Company: {application.company}</p>
          <p>Role: {application.role}</p>
          <p>Status: {application.status}</p>
          <p>Date: {application.appliedDate}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      )}
    </div>
  );
}
export default ApplicationCard;

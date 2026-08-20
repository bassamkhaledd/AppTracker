import { useState, useEffect } from 'react';
import ApplicationCard from './components/ApplicationCard';
import './App.css';

function App() {
  const [applications, setApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('date-asc');

  useEffect(() => {
    fetch('http://localhost:3000/applications')
      .then((response) => response.json())
      .then((data) => {
        setApplications(data);
      });
  }, []);
  const visibleApplications = applications
    .filter((app) => statusFilter === 'all' || app.status === statusFilter)
    .filter(
      (app) =>
        app.company.toLowerCase().includes(searchText.toLowerCase()) ||
        app.role.toLowerCase().includes(searchText.toLowerCase()),
    )
    .sort((a, b) => {
      const dateA = new Date(a.appliedDate);
      const dateB = new Date(b.appliedDate);
      return sortBy === 'date-asc' ? dateA - dateB : dateB - dateA;
    });
  function getVisibleApplicationsByStatus(statuses) {
    return visibleApplications.filter((application) =>
      statuses.includes(application.status),
    );
  }
  function handleUpdate(id, updatedData) {
    const dataWithTimestamp = {
      ...updatedData,
      updatedAt: new Date().toISOString(),
    };
    fetch(`http://localhost:3000/applications/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dataWithTimestamp),
    })
      .then((response) => response.json())
      .then((updatedApplication) => {
        setApplications((prev) =>
          prev.map((app) => (app.id === id ? updatedApplication : app)),
        );
      });
  }
  const statusCounts = applications.reduce((acc, app) => {
    acc[app.status] = (acc[app.status] || 0) + 1;
    return acc;
  }, {});
  const oldestApplication = applications.reduce((oldest, app) => {
    return new Date(app.updatedAt) < new Date(oldest.updatedAt) ? app : oldest;
  }, applications[0] || {});
  return (
    <div>
      <h1>Application Tracker</h1>
      <div className="stats">
        <p>Total Applications: {applications.length}</p>
        <p>Applied: {statusCounts.applied || 0}</p>
        <p>Screening: {statusCounts.screening || 0}</p>
        <p>Interview: {statusCounts.interview || 0}</p>
        <p>Offer: {statusCounts.offer || 0}</p>
        <p>Rejected: {statusCounts.rejected || 0}</p>
        {oldestApplication.company && (
          <p>
            Oldest Application: {oldestApplication.company} -{' '}
            {oldestApplication.role}
          </p>
        )}
      </div>
      <div className="filters">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="applied">Applied</option>
          <option value="screening">Screening</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
        <input
          type="text"
          placeholder="Search by company or role"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date-asc">Oldest</option>
          <option value="date-desc">Newest</option>
        </select>
      </div>
      <div className="board">
        <div className="column applied">
          <h2>Applied</h2>
          {getVisibleApplicationsByStatus(['applied']).map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
        <div className="column screening">
          <h2>Screening</h2>
          {getVisibleApplicationsByStatus(['screening']).map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
        <div className="column interview">
          <h2>Interview</h2>
          {getVisibleApplicationsByStatus(['interview']).map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
        <div className="column offer">
          <h2> Offer</h2>
          {getVisibleApplicationsByStatus(['offer']).map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
        <div className="column rejected">
          <h2> Rejected</h2>
          {getVisibleApplicationsByStatus(['rejected']).map((application) => (
            <ApplicationCard
              key={application.id}
              application={application}
              onUpdate={handleUpdate}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;

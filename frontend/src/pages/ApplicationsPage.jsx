import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { APPLICATIONS_DATA } from '../data/siteData';
import { useHighlightTarget } from '../hooks/useHighlightTarget';
import { fetchApplications } from '../services/api';

export default function ApplicationsPage() {
  const [applications, setApplications] = useState(APPLICATIONS_DATA);
  const [selectedApp, setSelectedApp] = useState(null);
  const location = useLocation();
  useHighlightTarget();

  useEffect(() => {
    const controller = new AbortController();
    fetchApplications(controller.signal)
      .then((data) => {
        if (Array.isArray(data.applications) && data.applications.length > 0) {
          setApplications(data.applications);
        }
      })
      .catch(() => {
        // Keep initial local data if backend is unavailable
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (location.state?.highlightId) {
      const matched = applications.find((a) => a.id === location.state.highlightId);
      if (matched) setSelectedApp(matched);
    }
  }, [location.state, applications]);

  return (
    <section id="apps" className="page-sec">
      <h1>Applications of AI</h1>
      <p className="lead">Select a field to see how AI helps.</p>

      <div className="grid g3 apps">
        {applications.map((app) => (
          <button
            key={app.id}
            id={app.id}
            type="button"
            className={`card app${selectedApp?.id === app.id ? ' on' : ''}`}
            onClick={() => setSelectedApp(app)}
          >
            <div className="ic">{app.icon}</div>
            <h4>{app.title}</h4>
          </button>
        ))}
      </div>

      <div id="appInfo" className="card info" aria-live="polite">
        <h4>{selectedApp ? selectedApp.title : 'Choose a field'}</h4>
        <p>
          {selectedApp
            ? selectedApp.description
            : 'Tap any card above to learn how AI is used there.'}
        </p>
      </div>
    </section>
  );
}

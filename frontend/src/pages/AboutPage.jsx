import { useEffect, useState } from 'react';
import { ABOUT_DATA } from '../data/siteData';
import { useHighlightTarget } from '../hooks/useHighlightTarget';
import { fetchAboutData } from '../services/api';

export default function AboutPage() {
  useHighlightTarget();
  const [about, setAbout] = useState(ABOUT_DATA);

  useEffect(() => {
    const controller = new AbortController();
    fetchAboutData(controller.signal)
      .then((res) => {
        if (res?.data) {
          setAbout(res.data);
        }
      })
      .catch(() => {
        // Keep initial local data if backend is unavailable
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="about" className="page-sec">
      <h1>About AI</h1>
      <p id="about-lead" className="lead">
        {about.lead}
      </p>

      <div className="grid g2">
        <article id="about-history" className="card">
          <h3>A short history of AI</h3>
          <ol className="timeline">
            {about.timeline.map((item) => (
              <li key={item.year}>
                <b>{item.year}</b> {item.text}
              </li>
            ))}
          </ol>
        </article>

        <article id="about-how" className="card">
          <h3>How AI works</h3>
          <div className="steps">
            {about.howItWorks.map((item) => (
              <div key={item.step}>
                <span>{item.step}</span>
                <p>
                  <b>{item.title}</b> {item.text}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>

      <h3 className="sub">Types of Artificial Intelligence</h3>
      <div className="grid g4">
        {about.types.map((type) => (
          <article key={type.id} id={type.id} className="card">
            <h4>{type.title}</h4>
            <p>{type.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

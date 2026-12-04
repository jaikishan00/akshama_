import { useEffect, useState } from 'react';
import { FUTURE_DATA } from '../data/siteData';
import { useHighlightTarget } from '../hooks/useHighlightTarget';
import { fetchFutureData } from '../services/api';

export default function FuturePage() {
  useHighlightTarget();
  const [future, setFuture] = useState(FUTURE_DATA);

  useEffect(() => {
    const controller = new AbortController();
    fetchFutureData(controller.signal)
      .then((res) => {
        if (res?.data) {
          setFuture(res.data);
        }
      })
      .catch(() => {
        // Keep initial local data if backend is unavailable
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="future" className="page-sec">
      <h1>Future of AI</h1>

      <div className="grid g3">
        {future.cards.map((card) => (
          <article key={card.id} id={card.id} className="card">
            <h3>{card.title}</h3>
            <ul className="ticks">
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="card callout">
        <h3>{future.callout.title}</h3>
        <p>{future.callout.description}</p>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import NeuralNetworkSvg from '../components/NeuralNetworkSvg';
import { HERO_STATS, HOME_HIGHLIGHTS } from '../data/siteData';
import { useHighlightTarget } from '../hooks/useHighlightTarget';
import { fetchHomeData } from '../services/api';

function StatCounter({ target }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= target) {
        clearInterval(timer);
      }
    }, 90);
    return () => clearInterval(timer);
  }, [target]);

  return <b>{count}</b>;
}

export default function HomePage() {
  useHighlightTarget();
  const [stats, setStats] = useState(HERO_STATS);

  useEffect(() => {
    const controller = new AbortController();
    fetchHomeData(controller.signal)
      .then((data) => {
        if (Array.isArray(data.stats) && data.stats.length > 0) {
          setStats(data.stats);
        }
      })
      .catch(() => {
        // Keep initial local stats if backend is unavailable
      });

    return () => controller.abort();
  }, []);

  return (
    <>
      <section id="home" className="hero">
        <div className="hero-text">
          <h1>Discover the World of Artificial Intelligence</h1>
          <p>Explore how AI is transforming our world.</p>
          <div className="row">
            <Link className="btn" to="/about">
              Explore AI
            </Link>
            <Link className="btn ghost" to="/tools">
              See AI tools
            </Link>
          </div>
          <ul className="stats">
            {stats.map((stat) => (
              <li key={stat.id}>
                <StatCounter target={stat.value} /> {stat.label}
              </li>
            ))}
          </ul>
        </div>
        <NeuralNetworkSvg />
      </section>

      <section className="sec alt">
        <h2>Explore AI World</h2>
        <p className="lead">
          Navigate through each topic page to learn how artificial intelligence works, the tools shaping today, and where the technology is heading.
        </p>
        <div className="grid g3">
          {HOME_HIGHLIGHTS.map((item) => (
            <Link key={item.to} to={item.to} className="card card-link">
              <div className="ic">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ML_TABS } from '../data/siteData';
import { useHighlightTarget } from '../hooks/useHighlightTarget';
import { fetchMlData } from '../services/api';

export default function MachineLearningPage() {
  const [tabs, setTabs] = useState(ML_TABS);
  const [activeTab, setActiveTab] = useState('p1');
  const [sliderValue, setSliderValue] = useState(40);
  const location = useLocation();
  useHighlightTarget();

  useEffect(() => {
    const controller = new AbortController();
    fetchMlData(controller.signal)
      .then((res) => {
        if (Array.isArray(res?.data?.tabs) && res.data.tabs.length > 0) {
          setTabs(res.data.tabs);
        }
      })
      .catch(() => {
        // Keep initial local data if backend is unavailable
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (location.state?.panelId) {
      setActiveTab(location.state.panelId);
    }
  }, [location.state]);

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];
  const output = Math.round(sliderValue * 0.8);
  const signalStrength =
    output < 30 ? 'Weak signal' : output < 60 ? 'Medium signal' : 'Strong signal';

  return (
    <section id="ml" className="page-sec alt">
      <h1>Machine Learning</h1>

      <div className="tabs" role="tablist" aria-label="Machine Learning topics">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={activeTab === tab.id ? 'on' : undefined}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div id={currentTab.id} className="panel card" role="tabpanel">
        <h3>{currentTab.title}</h3>

        {currentTab.type === 'ml-intro' && (
          <p>
            Machine learning (ML) lets computers learn from examples instead of following fixed rules. There are three main styles:{' '}
            <b>supervised</b> learning (learn from labelled examples), <b>unsupervised</b> learning (find hidden groups) and{' '}
            <b>reinforcement</b> learning (learn by trial, error and rewards).
          </p>
        )}

        {currentTab.type === 'text' && <p>{currentTab.description}</p>}

        {currentTab.type === 'neural-demo' && (
          <>
            <p>{currentTab.description}</p>
            <div className="demo">
              <label>
                Try it: slide the input{' '}
                <input
                  id="inp"
                  type="range"
                  min="0"
                  max="100"
                  value={sliderValue}
                  onChange={(e) => setSliderValue(Number(e.target.value))}
                />
              </label>
              <p>
                Input <b id="vi">{sliderValue}</b> → weight 0.8 → output <b id="vo">{output}</b> →{' '}
                <b id="vd">{signalStrength}</b>
              </p>
            </div>
          </>
        )}

        {currentTab.type === 'list' && (
          <ul className="ticks">
            {currentTab.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { TOOL_CATEGORIES, TOOLS_DATA } from '../data/siteData';
import { useHighlightTarget } from '../hooks/useHighlightTarget';
import { fetchTools } from '../services/api';

export default function ToolsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [tools, setTools] = useState(TOOLS_DATA);
  const location = useLocation();
  useHighlightTarget();

  useEffect(() => {
    if (location.state?.resetToolFilter) {
      setActiveFilter('all');
    }
  }, [location.state]);

  useEffect(() => {
    const controller = new AbortController();
    fetchTools('all', controller.signal)
      .then((data) => {
        if (Array.isArray(data.tools) && data.tools.length > 0) {
          setTools(data.tools);
        }
      })
      .catch(() => {
        // Keep initial local data if backend is unavailable
      });

    return () => controller.abort();
  }, []);

  const filteredTools = useMemo(() => {
    if (activeFilter === 'all') return tools;
    return tools.filter((tool) => tool.categories.includes(activeFilter));
  }, [activeFilter, tools]);

  return (
    <section id="tools" className="page-sec alt">
      <h1>AI Tools</h1>
      <p className="lead">Popular tools to try. Pick a category to filter.</p>

      <div className="chips" id="chips" role="group" aria-label="Filter AI tools">
        {TOOL_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            className={activeFilter === category.id ? 'on' : undefined}
            onClick={() => setActiveFilter(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="grid g3" id="toolGrid">
        {filteredTools.map((tool) => (
          <article key={tool.id} id={tool.id} className="card tool">
            <div className="ic">{tool.icon}</div>
            <h4>{tool.name}</h4>
            <p>{tool.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

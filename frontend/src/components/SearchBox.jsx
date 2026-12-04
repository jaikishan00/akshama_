import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SEARCH_INDEX } from '../data/siteData';
import { searchContent } from '../services/api';

export default function SearchBox({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const trimmed = query.trim().toLowerCase();
    if (trimmed.length < 2) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const data = await searchContent(trimmed, controller.signal);
        setResults(data.results || []);
      } catch (error) {
        if (error.name === 'AbortError') return;
        const localHits = SEARCH_INDEX.filter((item) => item.text.includes(trimmed)).slice(0, 6);
        setResults(localHits);
      }
    }, 150);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleSelect = (item) => {
    onClose();
    setQuery('');
    navigate(item.route, {
      state: {
        highlightId: item.id,
        panelId: item.panelId,
        resetToolFilter: item.route === '/tools',
        timestamp: Date.now(),
      },
    });
  };

  return (
    <div id="searchBox" className="searchbox" hidden={!isOpen}>
      <input
        ref={inputRef}
        id="q"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search topics, e.g. robot, ChatGPT, neural…"
        aria-label="Search"
      />
      <div id="results">
        {query.trim().length >= 2 && results.length === 0 && (
          <p>No results. Try another word.</p>
        )}
        {results.map((hit) => (
          <button
            key={`${hit.route}-${hit.id}`}
            type="button"
            onClick={() => handleSelect(hit)}
          >
            {hit.title}
            <br />
            <small>{hit.section}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

const API_BASE = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || `Request failed with status ${response.status}`);
  }

  return payload;
}

export function fetchHomeData(signal) {
  return request('/content/home', { signal });
}

export function fetchAboutData(signal) {
  return request('/content/about', { signal });
}

export function fetchMlData(signal) {
  return request('/content/ml', { signal });
}

export function fetchFutureData(signal) {
  return request('/content/future', { signal });
}

export function fetchTools(category = 'all', signal) {
  const query = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
  return request(`/tools${query}`, { signal });
}

export function fetchApplications(signal) {
  return request('/applications', { signal });
}

export function searchContent(query, signal) {
  return request(`/search?q=${encodeURIComponent(query)}`, { signal });
}

export function submitContact(data) {
  return request('/contact', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

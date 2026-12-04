import { getDb } from '../db/database.js';
import { sanitizeText } from '../middleware/validate.js';

function buildSearchIndex(db) {
  const index = [];

  const aboutRow = db.prepare("SELECT payload FROM content_sections WHERE slug = 'about'").get();
  if (aboutRow) {
    const about = JSON.parse(aboutRow.payload);
    index.push({
      id: 'about-lead',
      section: 'About AI',
      route: '/about',
      title: 'About AI',
      text: `${about.lead} what is artificial intelligence definition`.toLowerCase(),
    });
    index.push({
      id: 'about-history',
      section: 'About AI',
      route: '/about',
      title: 'A short history of AI',
      text: `${about.timeline.map((t) => `${t.year} ${t.text}`).join(' ')} history timeline turing dartmouth deep blue alphago`.toLowerCase(),
    });
    index.push({
      id: 'about-how',
      section: 'About AI',
      route: '/about',
      title: 'How AI works',
      text: `${about.howItWorks.map((s) => `${s.title} ${s.text}`).join(' ')} how ai works data model training prediction`.toLowerCase(),
    });
    for (const type of about.types) {
      index.push({
        id: type.id,
        section: 'About AI',
        route: '/about',
        title: type.title,
        text: `${type.title} ${type.description} ${type.keywords}`.toLowerCase(),
      });
    }
  }

  const tools = db.prepare('SELECT id, name, description, keywords FROM tools ORDER BY rowid ASC').all();
  for (const tool of tools) {
    index.push({
      id: tool.id,
      section: 'AI Tools',
      route: '/tools',
      title: tool.name,
      text: `${tool.name} ${tool.description} ${tool.keywords}`.toLowerCase(),
    });
  }

  const apps = db
    .prepare('SELECT id, title, description, keywords FROM applications ORDER BY sort_order ASC')
    .all();
  for (const app of apps) {
    index.push({
      id: app.id,
      section: 'Applications of AI',
      route: '/apps',
      title: app.title,
      text: `${app.title} ${app.description} ${app.keywords}`.toLowerCase(),
    });
  }

  const mlRow = db.prepare("SELECT payload FROM content_sections WHERE slug = 'ml'").get();
  if (mlRow) {
    const ml = JSON.parse(mlRow.payload);
    for (const tab of ml.tabs) {
      index.push({
        id: tab.id,
        section: 'Machine Learning',
        route: '/ml',
        panelId: tab.id,
        title: tab.title,
        text: `${tab.title} ${tab.description || ''} ${(tab.items || []).join(' ')} ${tab.keywords}`.toLowerCase(),
      });
    }
  }

  const futureRow = db.prepare("SELECT payload FROM content_sections WHERE slug = 'future'").get();
  if (futureRow) {
    const future = JSON.parse(futureRow.payload);
    for (const card of future.cards) {
      index.push({
        id: card.id,
        section: 'Future of AI',
        route: '/future',
        title: card.title,
        text: `${card.title} ${card.items.join(' ')} ${card.keywords}`.toLowerCase(),
      });
    }
  }

  return index;
}

export function searchSite(req, res, next) {
  try {
    const query = sanitizeText(req.query.q || '', 120).toLowerCase();
    if (query.length < 2) {
      return res.json({ query, results: [] });
    }

    const db = getDb();
    const index = buildSearchIndex(db);
    const results = index
      .filter((item) => item.text.includes(query))
      .slice(0, 6)
      .map(({ text: _text, ...rest }) => rest);

    res.json({
      query,
      results,
    });
  } catch (error) {
    next(error);
  }
}

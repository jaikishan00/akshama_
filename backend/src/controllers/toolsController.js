import { getDb } from '../db/database.js';
import { createHttpError, sanitizeText } from '../middleware/validate.js';

const VALID_CATEGORIES = new Set(['chat', 'image', 'work']);

function formatToolRow(row) {
  return {
    id: row.id,
    icon: row.icon,
    name: row.name,
    description: row.description,
    categories: JSON.parse(row.categories),
    keywords: row.keywords,
    createdAt: row.created_at,
  };
}

export function listTools(req, res, next) {
  try {
    const db = getDb();
    const category = sanitizeText(req.query.category || '', 20).toLowerCase();

    const rows = db.prepare('SELECT * FROM tools ORDER BY rowid ASC').all();
    let tools = rows.map(formatToolRow);

    if (category && category !== 'all') {
      tools = tools.filter((tool) => tool.categories.includes(category));
    }

    res.json({
      count: tools.length,
      tools,
    });
  } catch (error) {
    next(error);
  }
}

export function createTool(req, res, next) {
  try {
    const name = sanitizeText(req.body?.name, 80);
    const description = sanitizeText(req.body?.description, 300);
    const icon = sanitizeText(req.body?.icon, 8) || '🤖';
    const rawCategories = Array.isArray(req.body?.categories) ? req.body.categories : [];
    const categories = rawCategories
      .map((c) => sanitizeText(c, 20).toLowerCase())
      .filter((c) => VALID_CATEGORIES.has(c));

    if (!name || !description || categories.length === 0) {
      return next(
        createHttpError(
          400,
          'Please provide a tool name, description, and at least one valid category (chat, image, work).'
        )
      );
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const id = `tool-${slug}-${Date.now().toString(36)}`;
    const keywords = sanitizeText(req.body?.keywords || `${name} ${categories.join(' ')}`, 200).toLowerCase();

    const db = getDb();
    db.prepare(`
      INSERT INTO tools (id, icon, name, description, categories, keywords)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, icon, name, description, JSON.stringify(categories), keywords);

    const created = db.prepare('SELECT * FROM tools WHERE id = ?').get(id);
    res.status(201).json({
      tool: formatToolRow(created),
    });
  } catch (error) {
    next(error);
  }
}

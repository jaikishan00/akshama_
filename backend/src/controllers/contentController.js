import { getDb } from '../db/database.js';
import { createHttpError } from '../middleware/validate.js';

export function getHealth(req, res) {
  const db = getDb();
  const toolsCount = db.prepare('SELECT COUNT(*) AS count FROM tools').get().count;
  const appsCount = db.prepare('SELECT COUNT(*) AS count FROM applications').get().count;

  res.json({
    status: 'ok',
    service: 'ai-world-backend',
    uptimeSeconds: Math.round(process.uptime()),
    database: {
      connected: true,
      toolsCount,
      applicationsCount: appsCount,
    },
  });
}

export function getHomeData(req, res) {
  const db = getDb();
  const toolsCount = db.prepare('SELECT COUNT(*) AS count FROM tools').get().count;
  const appsCount = db.prepare('SELECT COUNT(*) AS count FROM applications').get().count;

  res.json({
    stats: [
      { id: 'c1', value: 7, label: 'sections to learn' },
      { id: 'c2', value: Math.max(10, toolsCount), label: 'AI tools covered' },
      { id: 'c3', value: appsCount, label: 'industries explored' },
    ],
  });
}

export function getSectionContent(slug) {
  return (req, res, next) => {
    try {
      const db = getDb();
      const row = db
        .prepare('SELECT payload, updated_at FROM content_sections WHERE slug = ?')
        .get(slug);

      if (!row) {
        return next(createHttpError(404, `Content section '${slug}' not found.`));
      }

      res.json({
        slug,
        updatedAt: row.updated_at,
        data: JSON.parse(row.payload),
      });
    } catch (error) {
      next(error);
    }
  };
}

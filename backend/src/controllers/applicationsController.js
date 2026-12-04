import { getDb } from '../db/database.js';

export function listApplications(req, res, next) {
  try {
    const db = getDb();
    const applications = db
      .prepare('SELECT id, icon, title, description, keywords FROM applications ORDER BY sort_order ASC')
      .all();

    res.json({
      count: applications.length,
      applications,
    });
  } catch (error) {
    next(error);
  }
}

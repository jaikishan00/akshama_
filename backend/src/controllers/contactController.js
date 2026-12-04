import { getDb } from '../db/database.js';
import { createHttpError, isValidEmail, sanitizeText } from '../middleware/validate.js';

export function submitContact(req, res, next) {
  try {
    const name = sanitizeText(req.body?.name, 100);
    const email = sanitizeText(req.body?.email, 160);
    const message = sanitizeText(req.body?.message, 2000);

    if (!name || !isValidEmail(email) || !message) {
      return next(
        createHttpError(400, 'Please fill in every field with a valid email address.')
      );
    }

    const db = getDb();
    const result = db
      .prepare('INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)')
      .run(name, email, message);

    const saved = db
      .prepare('SELECT id, name, email, message, created_at FROM contact_messages WHERE id = ?')
      .get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: `Thanks, ${saved.name}! Your message (#${saved.id}) has been received and saved.`,
      submission: {
        id: saved.id,
        name: saved.name,
        email: saved.email,
        createdAt: saved.created_at,
      },
    });
  } catch (error) {
    next(error);
  }
}

export function listContactMessages(req, res, next) {
  try {
    const db = getDb();
    const messages = db
      .prepare('SELECT id, name, email, message, created_at FROM contact_messages ORDER BY id DESC LIMIT 50')
      .all();

    res.json({
      count: messages.length,
      messages,
    });
  } catch (error) {
    next(error);
  }
}

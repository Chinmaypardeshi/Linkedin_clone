const express = require('express');
const pool = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.id, p.author_id, u.name AS author_name, p.content, p.likes_count, p.comments_count, p.created_at
       FROM posts p
       JOIN users u ON u.id = p.author_id
       ORDER BY p.created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  const { content } = req.body;
  if (!content || !content.trim()) {
    return res.status(400).json({ message: 'Post content is required' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO posts (author_id, content)
       VALUES ($1, $2)
       RETURNING id, author_id, content, likes_count, comments_count, created_at`,
      [req.user.id, content.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/:id/like', requireAuth, async (req, res) => {
  const postId = Number(req.params.id);
  try {
    const result = await pool.query(
      `UPDATE posts
       SET likes_count = likes_count + 1
       WHERE id = $1
       RETURNING id, likes_count`,
      [postId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

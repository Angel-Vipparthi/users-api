const express = require('express');
const router = express.Router();
const supabase = require('../supabase');

// ✅ GET /public-api/users — Get all users
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.per_page) || 20;
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const { data, error, count } = await supabase
      .from('users')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to);

    if (error) throw error;

    const totalPages = Math.ceil(count / limit);

    res.status(200).json({
      code: 200,
      meta: {
        pagination: {
          total: count,
          pages: totalPages,
          page: page,
          limit: limit
        }
      },
      data: data
    });
  } catch (err) {
    res.status(500).json({ code: 500, meta: null, data: { message: err.message } });
  }
});

// ✅ GET /public-api/users/:id — Get single user
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      return res.status(404).json({
        code: 404,
        meta: null,
        data: { message: 'Resource not found' }
      });
    }

    res.status(200).json({ code: 200, meta: null, data: data });
  } catch (err) {
    res.status(500).json({ code: 500, meta: null, data: { message: err.message } });
  }
});

// ✅ POST /public-api/users — Create a new user
router.post('/', async (req, res) => {
  try {
    const { name, email, gender, status } = req.body;

    // Validation — return GoREST style 422 errors
    let validationErrors = [];

    if (!name)   validationErrors.push({ field: 'name',   message: "can't be blank" });
    if (!email)  validationErrors.push({ field: 'email',  message: "can't be blank" });
    if (!gender) validationErrors.push({ field: 'gender', message: "can't be blank" });
    if (!status) validationErrors.push({ field: 'status', message: "can't be blank" });

    if (validationErrors.length > 0) {
      return res.status(422).json({ code: 422, meta: null, data: validationErrors });
    }

    const { data, error } = await supabase
      .from('users')
      .insert([{ name, email, gender, status }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ code: 201, meta: null, data: data });

  } catch (err) {
    // Duplicate email — GoREST returns 422
    if (err.message.includes('duplicate') || err.code === '23505') {
      return res.status(422).json({
        code: 422,
        meta: null,
        data: [{ field: 'email', message: 'has already been taken' }]
      });
    }
    res.status(500).json({ code: 500, meta: null, data: { message: err.message } });
  }
});

// ✅ PUT /public-api/users/:id — Full update a user
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, gender, status } = req.body;

    const { data: existing } = await supabase
      .from('users').select('id').eq('id', id).single();

    if (!existing) {
      return res.status(404).json({
        code: 404, meta: null, data: { message: 'Resource not found' }
      });
    }

    const { data, error } = await supabase
      .from('users')
      .update({ name, email, gender, status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    res.status(200).json({ code: 200, meta: null, data: data });
  } catch (err) {
    res.status(500).json({ code: 500, meta: null, data: { message: err.message } });
  }
});

// ✅ PATCH /public-api/users/:id — Partial update a user
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (Object.keys(updates).length === 0) {
      return res.status(422).json({
        code: 422, meta: null,
        data: [{ field: 'base', message: 'No fields provided to update' }]
      });
    }

    const { data: existing } = await supabase
      .from('users').select('id').eq('id', id).single();

    if (!existing) {
      return res.status(404).json({
        code: 404, meta: null, data: { message: 'Resource not found' }
      });
    }

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    res.status(200).json({ code: 200, meta: null, data: data });
  } catch (err) {
    res.status(500).json({ code: 500, meta: null, data: { message: err.message } });
  }
});

// ✅ DELETE /public-api/users/:id — Delete a user
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data: existing } = await supabase
      .from('users').select('id').eq('id', id).single();

    if (!existing) {
      return res.status(404).json({
        code: 404, meta: null, data: { message: 'Resource not found' }
      });
    }

    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.status(204).json({ code: 204, meta: null, data: null });

  } catch (err) {
    res.status(500).json({ code: 500, meta: null, data: { message: err.message } });
  }
});

module.exports = router;
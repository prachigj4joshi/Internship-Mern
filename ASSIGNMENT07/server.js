const express = require('express');
const dotenv = require('dotenv');
const db = require('db.js');
dotenv.config();
const app = express();
// Middleware to accept JSON data
app.use(express.json());

// 1. USERS MANAGEMENT
// 1. Get all users
app.get('/users', async (req, res) => {
    try {
        const sql = 'SELECT * FROM users';
        const [rows] = await db.execute(sql);

        res.json(rows);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 2. Get user by ID
app.get('/users/:userId', async (req, res) => {
    try {
        const userId = req.params.userId;

        const sql = 'SELECT * FROM users WHERE user_id = ?';
        const [rows] = await db.execute(sql, [userId]);

        res.json(rows[0] || null);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 3. Get user by Email
app.get('/users/by-email/:email', async (req, res) => {
    try {
        const email = req.params.email;

        const sql = 'SELECT * FROM users WHERE email = ?';
        const [rows] = await db.execute(sql, [email]);

        res.json(rows[0] || null);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 4. Create user
app.post('/users', async (req, res) => {
    try {
        const { name, email, password, phone, designation, role } = req.body;

        const sql = `
            INSERT INTO users
            (name, email, password, phone, designation, role)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const [result] = await db.execute(sql, [
            name, email, password, phone, designation, role
        ]);

        res.json({
            message: 'User created successfully',
            userId: result.insertId
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 5. Update user
app.put('/users/:userId', async (req, res) => {
    try {
        const userId = req.params.userId;

        const { name, phone, designation } = req.body;

        const sql = `
            UPDATE users
            SET name = ?, phone = ?, designation = ?
            WHERE user_id = ?
        `;

        const [result] = await db.execute(sql, [
            name, phone, designation, userId
        ]);

        res.json({
            affectedRows: result.affectedRows
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 6. Update user status
app.patch('/users/:userId/status', async (req, res) => {
    try {
        const userId = req.params.userId;
        const { status } = req.body;

        const sql = `
            UPDATE users
            SET status = ?
            WHERE user_id = ?
        `;
        const [result] = await db.execute(sql, [status, userId]);

        res.json({
            affectedRows: result.affectedRows
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 7. Delete user
app.delete('/users/:userId', async (req, res) => {
    try {
        const userId = req.params.userId;

        const sql = 'DELETE FROM users WHERE user_id = ?';

        const [result] = await db.execute(sql, [userId]);

        res.json({
            affectedRows: result.affectedRows
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 2. COURSES MANAGEMENT
// 1. Get all courses
app.get('/courses', async (req, res) => {
    try {
        const sql = 'SELECT * FROM courses';
        const [rows] = await db.execute(sql);

        res.json(rows);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 2. Get course by ID
app.get('/courses/:courseId', async (req, res) => {
    try {
        const courseId = req.params.courseId;

        const sql = 'SELECT * FROM courses WHERE course_id = ?';
        const [rows] = await db.execute(sql, [courseId]);

        res.json(rows[0] || null);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 3. Create course
app.post('/courses', async (req, res) => {
    try {
        const {
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        } = req.body;

        const sql = `
            INSERT INTO courses
            (course_name, description, start_date, end_date, total_planned_hours)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [result] = await db.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        ]);

        res.json({
            message: 'Course created successfully',
            courseId: result.insertId
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 4. Update course
app.put('/courses/:courseId', async (req, res) => {
    try {
        const courseId = req.params.courseId;

        const {
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        } = req.body;

        const sql = `
            UPDATE courses
            SET course_name = ?,
                description = ?,
                start_date = ?,
                end_date = ?,
                total_planned_hours = ?
            WHERE course_id = ?
        `;

        const [result] = await db.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours,
            courseId
        ]);

        res.json({
            affectedRows: result.affectedRows
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 5. Update course status
app.patch('/courses/:courseId/status', async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const { status } = req.body;

        const sql = `
            UPDATE courses
            SET status = ?
            WHERE course_id = ?
        `;

        const [result] = await db.execute(sql, [status, courseId]);

        res.json({
            affectedRows: result.affectedRows
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 6. Delete course
app.delete('/courses/:courseId', async (req, res) => {
    try {
        const courseId = req.params.courseId;

        const sql = 'DELETE FROM courses WHERE course_id = ?';

        const [result] = await db.execute(sql, [courseId]);

        res.json({
            affectedRows: result.affectedRows
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 7. Get courses by status
app.get('/courses/status/:status', async (req, res) => {
    try {
        const status = req.params.status;

        const sql = 'SELECT * FROM courses WHERE status = ?';

        const [rows] = await db.execute(sql, [status]);

        res.json(rows);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 3. MODULES MANAGEMENT
// 1. Get all modules
app.get('/modules', async (req, res) => {
    try {
        const sql = 'SELECT * FROM modules';
        const [rows] = await db.execute(sql);

        res.json(rows);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 2. Get module by ID
app.get('/modules/:moduleId', async (req, res) => {
    try {
        const moduleId = req.params.moduleId;

        const sql = 'SELECT * FROM modules WHERE module_id = ?';
        const [rows] = await db.execute(sql, [moduleId]);

        res.json(rows[0] || null);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 3. Get modules by course
app.get('/courses/:courseId/modules', async (req, res) => {
    try {
        const courseId = req.params.courseId;

        const sql = 'SELECT * FROM modules WHERE course_id = ?';

        const [rows] = await db.execute(sql, [courseId]);

        res.json(rows);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 4. Create module
app.post('/modules', async (req, res) => {
    try {
        const {
            courseId,
            moduleName,
            description,
            plannedHours
        } = req.body;

        const sql = `
            INSERT INTO modules
            (course_id, module_name, description, planned_hours)
            VALUES (?, ?, ?, ?)
        `;

        const [result] = await db.execute(sql, [
            courseId,
            moduleName,
            description,
            plannedHours
        ]);

        res.json({
            message: 'Module created successfully',
            moduleId: result.insertId
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 5. Update module
app.put('/modules/:moduleId', async (req, res) => {
    try {
        const moduleId = req.params.moduleId;

        const { moduleName, description, plannedHours } = req.body;

        const sql = `
            UPDATE modules
            SET module_name = ?,
                description = ?,
                planned_hours = ?
            WHERE module_id = ?
        `;

        const [result] = await db.execute(sql, [
            moduleName,
            description,
            plannedHours,
            moduleId
        ]);

        res.json({
            affectedRows: result.affectedRows
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 6. Update module status
app.patch('/modules/:moduleId/status', async (req, res) => {
    try {
        const moduleId = req.params.moduleId;
        const { status } = req.body;

        const sql = `
            UPDATE modules
            SET status = ?
            WHERE module_id = ?
        `;

        const [result] = await db.execute(sql, [status, moduleId]);

        res.json({
            affectedRows: result.affectedRows
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// 7. Delete module
app.delete('/modules/:moduleId', async (req, res) => {
    try {
        const moduleId = req.params.moduleId;

        const sql = 'DELETE FROM modules WHERE module_id = ?';

        const [result] = await db.execute(sql, [moduleId]);

        res.json({
            affectedRows: result.affectedRows
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// START SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`);
});

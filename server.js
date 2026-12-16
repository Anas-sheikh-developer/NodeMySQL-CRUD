
const express = require('express');
const db = require('./config/db');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS Configuration
app.set('view engine', 'ejs');
app.use(express.static('public'));

// HOME - EJS Page
app.get('/', (req, res) => {

    const sql = 'SELECT * FROM students';

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).send(err.message);
        }

        res.render('index', {
            students: result
        });
    });
});

// CREATE - Add Student
app.post('/students', (req, res) => {

    const { name, email, course } = req.body;

    const sql = 'INSERT INTO students (name, email, course) VALUES (?, ?, ?)';

    db.query(sql, [name, email, course], (err, result) => {
        if (err) return res.status(500).send(err.message);

        res.send({
            message: 'Student Added Successfully!',
            id: result.insertId
        });
    });
});

// READ - Get All Students
app.get('/students', (req, res) => {

    const sql = 'SELECT * FROM students';

    db.query(sql, (err, result) => {
        if (err) return res.status(500).send(err.message);

        res.json(result);
    });
});

// UPDATE - Edit Student
app.put('/students/:id', (req, res) => {

    const { name, email, course } = req.body;
    const { id } = req.params;

    const sql = 'UPDATE students SET name=?, email=?, course=? WHERE id=?';

    db.query(sql, [name, email, course, id], (err, result) => {
        if (err) return res.status(500).send(err.message);

        if (result.affectedRows === 0) {
            return res.status(404).send('Student Not Found!');
        }

        res.send('Student Updated Successfully!');
    });
});

// DELETE - Remove Student
app.delete('/students/:id', (req, res) => {

    const { id } = req.params;

    const sql = 'DELETE FROM students WHERE id=?';

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).send(err.message);

        if (result.affectedRows === 0) {
            return res.status(404).send('Student Not Found!');
        }

        res.send('Student Deleted Successfully!');
    });
});

// SERVER
app.listen(3000, () => {
    console.log('Server running on port 3000');
});

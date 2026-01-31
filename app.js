const express = require('express');
const mysql = require('mysql2');

// TODO : Créer l'application Express
const app = express();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// TODO : Créer la connexion MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'app_conge'
});

db.connect(err => {
    if (err) throw err;
    console.log('Connecté à MySQL');
});

app.get('/', (req, res) => {
    res.send('Bienvenue dans ma conge');
});

// GET /conges
app.get('/conges', (req, res) => {
    // TODO : récupérer employee_code, SELECT, afficher demandes.ejs
    const employee_code = 'EMP001';

    db.query(
        'SELECT * FROM conges WHERE employee_code = ?',
        [employee_code],
        (err, results) => {
            if (err) throw err;
            res.render('demandes', { demandes: results });
        }
    );
});

// GET /conges/new
app.get('/conges/new', (req, res) => {
    // TODO : Afficher le formulaire
    res.render('form', { demande: null, errors: [] });
});

// POST /conges
app.post('/conges', (req, res) => {
    // TODO : récupérer données, valider dates, insérer (EN_ATTENTE)
    const { start_date, end_date, motif } = req.body;
    const employee_code = 'EMP001';
    const employee_name = 'Employé Test';

    const start = new Date(start_date);
    const end = new Date(end_date);
    const duration = (end - start) / (1000 * 60 * 60 * 24) + 1;

    if (start > end || duration > 30) {
        return res.render('form', {
            demande: null,
            errors: ['Dates invalides ou durée > 30 jours']
        });
    }

    db.query(
        `INSERT INTO conges 
        (employee_code, employee_name, start_date, end_date, motif, status)
        VALUES (?, ?, ?, ?, ?, 'EN_ATTENTE')`,
        [employee_code, employee_name, start_date, end_date, motif],
        () => res.redirect('/conges')
    );
});

// GET /conges/:id/edit
app.get('/conges/:id/edit', (req, res) => {
    // TODO : vérifier existence, vérifier status EN_ATTENTE
    db.query(
        'SELECT * FROM conges WHERE id = ? AND status = "EN_ATTENTE"',
        [req.params.id],
        (err, results) => {
            if (results.length === 0) return res.redirect('/conges');
            res.render('form', { demande: results[0], errors: [] });
        }
    );
});

// POST /conges/:id
app.post('/conges/:id', (req, res) => {
    // TODO : mise à jour si EN_ATTENTE
    const { start_date, end_date, motif } = req.body;

    const start = new Date(start_date);
    const end = new Date(end_date);
    const duration = (end - start) / (1000 * 60 * 60 * 24) + 1;

    if (start > end || duration > 30) {
        return res.redirect('/conges');
    }

    db.query(
        `UPDATE conges 
         SET start_date=?, end_date=?, motif=?
         WHERE id=? AND status='EN_ATTENTE'`,
        [start_date, end_date, motif, req.params.id],
        () => res.redirect('/conges')
    );
});

// POST /conges/:id/delete
app.post('/conges/:id/delete', (req, res) => {
    // TODO : suppression si EN_ATTENTE
    db.query(
        'DELETE FROM conges WHERE id=? AND status="EN_ATTENTE"',
        [req.params.id],
        () => res.redirect('/conges')
    );
});

// TODO : Démarrer le serveur sur le port 3000
app.listen(3000, () => {
    console.log('Serveur démarré sur http://localhost:3000/conges');
});

const express = require('express');
const nodemailer = require('nodemailer');
const { Client } = require('pg');
const path = require('path'); // ✅ WAJIB ADA
const app = express();
const PORT = 3000;

// PostgreSQL connection
const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'mox',
  password: 'khar020220',
  port: 5432,
});

client.connect()
  .then(() => console.log('Connected to PostgreSQL'))
  .catch(err => console.error('Connection error', err.stack));
// ⬇️ Ini harus sebelum semua route
app.use(express.static(path.join(__dirname, 'public')));
// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// Route test
app.get('/', (req, res) => {
  res.send('Welcome to MOX Backend!');
});

// Route contact form
app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;

  try {
    // Simpan ke database
    await client.query(
      'INSERT INTO contacts (name, email, message) VALUES ($1, $2, $3)',
      [name, email, message]
    );
    console.log('Saved to DB:', name, email, message);

    // Kirim email otomatis (PASTIKAN DI DALAM BLOCK INI)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'moxconnexion@gmail.com',
        pass: 'mjiw yarp apfa yhdw'
      }
    });

    const mailOptions = {
     from: `"${name} via Website" <moxconnexion@gmail.com>` ,
      to: 'moxconnexion@gmail.com', // atau email admin
      subject: 'New Message from Website Contact Form',
      replyTo: email, // 🔥 ini kunci agar tombol "Reply" ke email pengirim
      html: `
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong><br>${message}</p>
      `
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Email error:', error);
      } else {
        console.log('Email sent:', info.response);
      }
    });
    res.redirect('/thankyou.html');

  } catch (err) {
    console.error('Error:', err);
    res.status(500).send('Something went wrong.');
  }
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

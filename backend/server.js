const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 3000;

// Ini adalah "database" in-memory kita
const orders = [];
const messages = [];

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Endpoint API untuk menerima pesanan checkout
app.post('/api/checkout', (req, res) => {
    const orderData = req.body;

    // Menyimpan data pesanan ke dalam "database"
    orders.push(orderData);

    console.log('--- Pesanan Baru Diterima ---');
    console.log('Data Pesanan:', orderData);
    console.log('Total Pesanan Sekarang:', orders.length);
    console.log('------------------------------');

    res.status(200).json({
        message: 'Pesanan berhasil diproses!',
        orderId: Math.floor(Math.random() * 1000)
    });
});

// Endpoint API baru untuk menerima pesan dari formulir kontak
app.post('/api/contact', (req, res) => {
    const contactData = req.body;

    // Menyimpan data pesan ke dalam "database"
    messages.push(contactData);

    console.log('--- Pesan Kontak Baru Diterima ---');
    console.log('Data Pesan:', contactData);
    console.log('Total Pesan Sekarang:', messages.length);
    console.log('------------------------------------');

    res.status(200).json({
        message: 'Pesan berhasil dikirim!',
    });
});

// Endpoint baru: Mengambil data pesanan
app.get('/api/orders', (req, res) => {
    res.status(200).json(orders);
});

// Endpoint baru: Mengambil data pesan
app.get('/api/messages', (req, res) => {
    res.status(200).json(messages);
});

// Jalankan server
app.listen(port, () => {
    console.log(`Backend server berjalan di http://localhost:${port}`);
});
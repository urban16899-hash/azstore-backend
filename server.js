const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000; // Render ke liye important port

// API endpoint
app.get('/', (req, res) => {
    res.send('Hello from AzStore Server!');
});

app.get('/api/data', (req, res) => {
    res.json({ message: 'Server is running!', status: 'Active' });
});

// Server start karein
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
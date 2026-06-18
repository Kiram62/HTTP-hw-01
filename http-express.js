import express from 'express';
const app = express();
const port = process.env.PORT2 || 3000;



app.get('/', (req, res) => {
    const name = req.query.name || 'Guest';

    res.json({message: `Hello ${name}`});
});

app.listen(port, () => {
    console.log(`Server running on port ${port}. Press Ctrl+C to stop.`);
});
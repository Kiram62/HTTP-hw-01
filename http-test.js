import dotenv from "dotenv";
import * as http from "node:http";
dotenv.config();

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    const url = new URL(req.url, `http://${req.headers.host}`);
    const name = url.searchParams.get('name') || 'Guest';
    res.end(JSON.stringify({message: `Hello ${name}`}))
});


server.listen(port, () => console.log(`Server running on port ${port}. Press Ctrl+C to stop.`))
const express = require("express");
const redis = require("redis");

const app = express();


const client = redis.createClient({
  url: "redis://redis:6379"
});

client.connect();


app.get("/", (req, res) => {
    res.send(`
        <h1>Aboubakar</h1>
        <h2>Web and Mobile Development</h2>
        <p>Current Date and Time: ${new Date()}</p>
    `);
});


app.get("/about", (req, res) => {
    res.send(`
        <h1>About Me</h1>
        <p>
            My name is Aboubakar. I am a student in the Web and Mobile Development program.
            I enjoy learning web development, cloud computing, and mobile application development.
        </p>
    `);
});


app.get("/skills", (req, res) => {
    res.send(`
        <h1>My Skills</h1>
        <ul>
            <li>React.js</li>
            <li>Node.js</li>
            <li>Linux & Docker</li>
        </ul>
    `);
});


app.get("/count", async (req, res) => {
    const count = await client.incr("visits");
    res.send(`This page has been visited ${count} times.`);
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});
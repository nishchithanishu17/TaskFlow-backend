
const express = require("express");

const app = express();

app.use(express.json());

const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "users.json");

let users = JSON.parse(
    fs.readFileSync(usersFile, "utf8")
);

// GET API
app.get("/", (req, res) => {
    res.json({
        message: "Backend API is working!"
    });
});

// GET all users
app.get("/users", (req, res) => {
    res.json({
        success: true,
        users: users
    });
});

// POST API
app.post("/users", (req, res) => {

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            error: "Name and email are required"
        });
    }

    if (
        typeof name !== "string" ||
        typeof email !== "string"
    ) {
        return res.status(400).json({
            error: "Name and email must be strings"
        });
    }

    if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        return res.status(400).json({
            error: "Invalid email address"
        });
    }

    const newUser = {
        id: users.length + 1,
        name: name.trim(),
        email: email.trim()
    };

    users.push(newUser);

    fs.writeFileSync(
    usersFile,
    JSON.stringify(users, null, 2)
);

    res.status(201).json({
        message: "User added successfully!",
        user: newUser
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});

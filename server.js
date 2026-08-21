const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home route
app.get("/", (req, res) => {
    res.send("Backend is working! 🚀");
});

// Contact form API
app.post("/contact", (req, res) => {

    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            message: "Please fill all fields"
        });
    }

    const newContact = {
        id: Date.now(),
        name: name,
        email: email,
        message: message,
        createdAt: new Date().toISOString()
    };

    let contacts = [];

    if (fs.existsSync("contacts.json")) {
        contacts = JSON.parse(
            fs.readFileSync("contacts.json", "utf8")
        );
    }

    contacts.push(newContact);

    fs.writeFileSync(
        "contacts.json",
        JSON.stringify(contacts, null, 2)
    );

    res.json({
        message: "Message sent successfully! ✅"
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
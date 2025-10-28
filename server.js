const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

const usersFile = "./users.json";

// Create users.json if not present
if (!fs.existsSync(usersFile)) {
  fs.writeFileSync(usersFile, JSON.stringify([]));
}

// Utility functions
function readUsers() {
  return JSON.parse(fs.readFileSync(usersFile));
}
function writeUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// ✅ Signup API
app.post("/signup", (req, res) => {
  const { username, password } = req.body;
  const users = readUsers();

  if (users.find((u) => u.username === username)) {
    return res.json({ success: false, message: "Username already exists!" });
  }

  const newUser = {
    id: Date.now(),
    username,
    password,
  };

  users.push(newUser);
  writeUsers(users);

  res.json({ success: true, message: "Signup successful!" });
});

// ✅ Login API
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const users = readUsers();

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    res.json({ success: true, message: "Welcome back!" });
  } else {
    res.json({ success: false, message: "Invalid credentials!" });
  }
});

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.listen(PORT, () => console.log(`Gatekeeper running on http://localhost:${PORT}`));

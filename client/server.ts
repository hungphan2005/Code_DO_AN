import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const db = new Database("database.sqlite");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT,
    role TEXT DEFAULT 'user',
    avatar TEXT
  );

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER,
    content TEXT,
    mediaType TEXT,
    mediaUrl TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS groups (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    description TEXT,
    createdBy INTEGER,
    FOREIGN KEY(createdBy) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS group_members (
    groupId INTEGER,
    userId INTEGER,
    PRIMARY KEY(groupId, userId),
    FOREIGN KEY(groupId) REFERENCES groups(id),
    FOREIGN KEY(userId) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    senderId INTEGER,
    receiverId INTEGER,
    groupId INTEGER,
    content TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(senderId) REFERENCES users(id),
    FOREIGN KEY(receiverId) REFERENCES users(id),
    FOREIGN KEY(groupId) REFERENCES groups(id)
  );
`);

// Insert default users if not exists
const insertUser = db.prepare("INSERT OR IGNORE INTO users (email, password, name, role) VALUES (?, ?, ?, ?)");
insertUser.run("admin@gmail.com", "123456@", "Administrator", "admin");
insertUser.run("user@gmail.com", "123456", "Default User", "user");

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Auth Endpoints
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ? AND password = ?").get(email, password);
    if (user) {
      const { password, ...userWithoutPassword } = user as any;
      res.json(userWithoutPassword);
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.post("/api/register", (req, res) => {
    const { email, password, name } = req.body;
    try {
      const result = db.prepare("INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, 'user')").run(email, password, name);
      const user = db.prepare("SELECT * FROM users WHERE id = ?").get(result.lastInsertRowid);
      res.json(user);
    } catch (e) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  // Posts Endpoints
  app.get("/api/posts", (req, res) => {
    const posts = db.prepare(`
      SELECT posts.*, users.name as userName, users.avatar as userAvatar 
      FROM posts 
      JOIN users ON posts.userId = users.id 
      ORDER BY createdAt DESC
    `).all();
    res.json(posts);
  });

  app.post("/api/posts", (req, res) => {
    const { userId, content, mediaType, mediaUrl } = req.body;
    const result = db.prepare("INSERT INTO posts (userId, content, mediaType, mediaUrl) VALUES (?, ?, ?, ?)").run(userId, content, mediaType, mediaUrl);
    const post = db.prepare("SELECT * FROM posts WHERE id = ?").get(result.lastInsertRowid);
    res.json(post);
  });

  // Groups Endpoints
  app.get("/api/groups", (req, res) => {
    const groups = db.prepare("SELECT * FROM groups").all();
    res.json(groups);
  });

  app.post("/api/groups", (req, res) => {
    const { name, description, userId } = req.body;
    const result = db.prepare("INSERT INTO groups (name, description, createdBy) VALUES (?, ?, ?)").run(name, description, userId);
    db.prepare("INSERT INTO group_members (groupId, userId) VALUES (?, ?)").run(result.lastInsertRowid, userId);
    res.json({ id: result.lastInsertRowid, name, description });
  });

  // Messages Endpoints
  app.get("/api/messages/:userId/:otherId", (req, res) => {
    const { userId, otherId } = req.params;
    const messages = db.prepare(`
      SELECT * FROM messages 
      WHERE (senderId = ? AND receiverId = ?) OR (senderId = ? AND receiverId = ?)
      ORDER BY createdAt ASC
    `).all(userId, otherId, otherId, userId);
    res.json(messages);
  });

  app.post("/api/messages", (req, res) => {
    const { senderId, receiverId, groupId, content } = req.body;
    const result = db.prepare("INSERT INTO messages (senderId, receiverId, groupId, content) VALUES (?, ?, ?, ?)").run(senderId, receiverId, groupId, content);
    res.json({ id: result.lastInsertRowid });
  });

  // Admin Endpoints
  app.get("/api/admin/users", (req, res) => {
    const users = db.prepare("SELECT id, email, name, role FROM users").all();
    res.json(users);
  });

  app.delete("/api/admin/users/:id", (req, res) => {
    const { id } = req.params;
    db.prepare("DELETE FROM users WHERE id = ?").run(id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

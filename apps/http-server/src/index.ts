import "dotenv/config"; 
import express from "express";
import { client } from "@repo/db/client";

const app = express();
app.use(express.json());

// POST /signup
app.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await client.user.create({
      data: { username, password },
    });
    res.json({ message: "User created", userId: user.id });
  } catch (e) {
    console.error(e); 
    res.status(400).json({ error: "Username already exists" });
  }
});

// POST /login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await client.user.findUnique({ where: { username } });

  if (!user || user.password !== password) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  res.json({ message: "Login successful", userId: user.id });
});

app.listen(3001, () => console.log("Running on port 3001"));

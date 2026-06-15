import { WebSocketServer, WebSocket } from "ws";
import { client } from "@repo/db/client";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws: WebSocket) => {
  console.log("Client connected");

  ws.on("message", async (data) => {
    const { type, username, password } = JSON.parse(data.toString());

    if (type === "signup") {
      try {
        const user = await client.user.create({
          data: { username, password },
        });
        ws.send(JSON.stringify({ message: "User created", userId: user.id }));
      } catch {
        ws.send(JSON.stringify({ error: "Username already exists" }));
      }
    }

    if (type === "login") {
      const user = await client.user.findUnique({ where: { username } });

      if (!user || user.password !== password) {
        ws.send(JSON.stringify({ error: "Invalid credentials" }));
        return;
      }

      ws.send(JSON.stringify({ message: "Login successful", userId: user.id }));
    }
  });

  ws.on("close", () => console.log("Client disconnected"));
});

console.log("WS server running on port 8080");
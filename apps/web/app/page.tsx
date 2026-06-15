import { client } from "@repo/db/client";

export default async function Home() {
  const users = await client.user.findMany();

  return (
    <main style={s.main}>
      <h1 style={s.heading}>
        Users <span style={s.badge}>{users.length}</span>
      </h1>

      {users.length === 0 && <p style={s.empty}>No users found.</p>}

      <div style={s.list}>
        {users.map((user) => (
          <div key={user.id} style={s.card}>
            <div style={s.avatar}>
              {user.username?.[0]?.toUpperCase() ?? "?"}
            </div>
            <div>
              <p style={s.username}>{user.username}</p>
              <p style={s.id}>{user.id}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

const s = {
  main: {
    minHeight: "100vh",
    background: "#0f0f0f",
    padding: "48px 32px",
    fontFamily: "sans-serif",
    color: "#fff",
  },
  heading: {
    fontSize: "1.8rem",
    fontWeight: 700,
    marginBottom: "24px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  badge: {
    fontSize: "0.9rem",
    background: "#6366f1",
    padding: "2px 10px",
    borderRadius: "999px",
    fontWeight: 500,
  },
  list: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px",
    maxWidth: "560px",
  },
  card: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: "12px",
    padding: "16px 20px",
  },
  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "#6366f1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.1rem",
    fontWeight: 700,
    flexShrink: 0,
  },
  username: { margin: 0, fontSize: "1rem", fontWeight: 600 },
  id: { margin: "4px 0 0", fontSize: "0.72rem", color: "#555" },
  empty: { color: "#555" },
} as const;

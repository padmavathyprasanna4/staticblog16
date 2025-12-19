const STATIC_POSTS = [
  { id: 1, title: "First Blog Post", body: "This is a static blog post content." },
  { id: 2, title: "React Router Basics", body: "We can navigate between pages easily." },
  { id: 3, title: "Simple Static Blog", body: "This blog does not use any database or API." },
];

export default function Posts() {
  return (
    <div style={{ padding: 16, maxWidth: 1000, margin: "0 auto", fontFamily: "system-ui" }}>
      <h2>Posts</h2>
      <p>Here are some static posts:</p>

      <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
        {STATIC_POSTS.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              padding: 14,
              background: "#fff",
            }}
          >
            <h3 style={{ margin: "0 0 8px" }}>{p.title}</h3>
            <p style={{ margin: 0, color: "#374151" }}>{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

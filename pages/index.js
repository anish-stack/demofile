import os from "os";

export async function getServerSideProps() {
  return {
    props: {
      hostname: os.hostname(),
      port: process.env.PORT || "3000 (default)",
      nodeVersion: process.version,
      demoMessage: process.env.DEMO_MESSAGE || "(DEMO_MESSAGE env var not set)",
      secretCheck: process.env.DEMO_SECRET ? "✔ DEMO_SECRET loaded (value hidden)" : "✖ DEMO_SECRET missing",
      serverTime: new Date().toISOString(),
      deployId: process.env.HOSTNAME || "",
    },
  };
}

export default function Home(props) {
  const rows = [
    ["Server hostname", props.hostname],
    ["Listening port (PORT env)", props.port],
    ["Node version", props.nodeVersion],
    ["DEMO_MESSAGE", props.demoMessage],
    ["DEMO_SECRET", props.secretCheck],
    ["Server time (SSR)", props.serverTime],
  ];
  return (
    <main style={{ fontFamily: "ui-monospace, monospace", background: "#0a0c16", color: "#e2e8f0", minHeight: "100vh", display: "grid", placeItems: "center", margin: 0 }}>
      <div style={{ maxWidth: 560, width: "100%", padding: 24 }}>
        <h1 style={{ fontSize: 28, margin: 0 }}>
          🚀 hover<span style={{ color: "#9d86ff" }}>deploy</span> demo
        </h1>
        <p style={{ color: "#64748b", marginTop: 4 }}>
          If you can read this on your domain over HTTPS, the whole pipeline works:
          clone → install → build → PM2 → Nginx → SSL.
        </p>
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 20, fontSize: 14 }}>
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k} style={{ borderBottom: "1px solid #222948" }}>
                <td style={{ padding: "10px 8px", color: "#64748b", whiteSpace: "nowrap" }}>{k}</td>
                <td style={{ padding: "10px 8px", wordBreak: "break-all" }}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 16 }}>
          Health endpoint: <a href="/api/health" style={{ color: "#9d86ff" }}>/api/health</a> ·
          page is SSR — refresh and the server time changes.
        </p>
      </div>
    </main>
  );
}

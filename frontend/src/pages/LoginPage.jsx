import { useState } from "react";
import { theme } from "../data/data";
import Btn from "../components/Btn";
import { loginUser } from "../api";

function LoginPage({ setPage, setUser }) {
  const [form, setForm] = useState({ phone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await loginUser(form);
      if (res.success) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("user", JSON.stringify(res.user));
        setUser(res.user);
        setPage("home");
      } else {
        setError(res.message || "Login failed");
      }
    } catch (err) {
      setError("Server se connect nahi ho saka");
    }
    setLoading(false);
  };

  const inputStyle = {
    width: "100%", padding: "12px 16px", borderRadius: 10,
    border: "1.5px solid " + theme.borderMid, background: "#fff",
    color: theme.text, fontSize: 14, outline: "none",
    fontFamily: "Outfit, sans-serif", marginBottom: 12,
  };

  const labelStyle = {
    fontSize: 12, fontWeight: 600, color: theme.textMuted,
    marginBottom: 4, display: "block",
  };

  return (
    <div style={{ minHeight: "100vh", background: theme.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 440, background: "#fff", borderRadius: 20, padding: 32, boxShadow: "0 8px 32px rgba(29,78,216,0.12)", border: "1px solid " + theme.border }}>

        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🔧</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.primary }}>KhidmatGar</div>
          <div style={{ fontSize: 13, color: theme.textMuted, marginTop: 4 }}>Apne account mein login karein</div>
        </div>

        {error && (
          <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, padding: "10px 14px", marginBottom: 16, color: "#DC2626", fontSize: 13 }}>
            {error}
          </div>
        )}

        <label style={labelStyle}>Phone Number</label>
        <input value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="e.g. 03001234567" style={inputStyle} />

        <label style={labelStyle}>Password</label>
        <input type="password" value={form.password} onChange={e => update("password", e.target.value)} placeholder="Apna password likhein" style={inputStyle} />

        <div style={{ textAlign: "right", marginBottom: 20, marginTop: -4 }}>
          <span style={{ fontSize: 13, color: theme.primary, fontWeight: 600, cursor: "pointer" }}>Password bhool gaye?</span>
        </div>

        <Btn onClick={handleLogin} style={{ width: "100%", padding: "14px", fontSize: 15, marginBottom: 16, opacity: loading ? 0.7 : 1 }}>
          {loading ? "Login ho raha hai..." : "Login Karein →"}
        </Btn>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 1, background: theme.border }} />
          <span style={{ fontSize: 12, color: theme.textMuted }}>ya</span>
          <div style={{ flex: 1, height: 1, background: theme.border }} />
        </div>

        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: 13, color: theme.textMuted }}>Account nahi hai? </span>
          <span onClick={() => setPage("register")} style={{ fontSize: 13, color: theme.primary, fontWeight: 600, cursor: "pointer" }}>Register Karein</span>
        </div>

      </div>
    </div>
  );
}

export default LoginPage;

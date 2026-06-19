import { useState } from "react";
import { theme } from "../data/data";
import Btn from "../components/Btn";
import { registerUser } from "../api";

function RegisterPage({ setPage, setUser }) {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", password: "", city: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleRegister = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await registerUser({ ...form, role });
      if (res.success) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("user", JSON.stringify(res.user));
        setUser(res.user);
        setPage("home");
      } else {
        setError(res.message || "Register failed");
        setStep(2);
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

        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🔧</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.primary }}>KhidmatGar</div>
          <div style={{ fontSize: 13, color: theme.textMuted, marginTop: 4 }}>Account banao — bilkul free!</div>
        </div>

        <div style={{ display: "flex", gap: 6, marginBottom: 24 }}>
          {[1, 2].map(s => (
            <div key={s} style={{ flex: 1, height: 4, borderRadius: 4, background: step >= s ? theme.primary : theme.border, transition: "all 0.3s" }} />
          ))}
        </div>

        {error && (
          <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, padding: "10px 14px", marginBottom: 16, color: "#DC2626", fontSize: 13 }}>
            {error}
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.dark, marginBottom: 6 }}>Aap kaun hain?</h2>
            <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>Apna role choose karo</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
              {[
                { id: "customer", icon: "👤", title: "Customer", sub: "Service dhundna chahta hun" },
                { id: "provider", icon: "🔧", title: "Service Provider", sub: "Apni services offer karna chahta hun" },
              ].map(r => (
                <div key={r.id} onClick={() => setRole(r.id)} style={{ padding: "16px 20px", borderRadius: 14, border: "2px solid " + (role === r.id ? theme.primary : theme.border), background: role === r.id ? theme.primaryGlow : "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, transition: "all 0.2s" }}>
                  <div style={{ fontSize: 28 }}>{r.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: theme.dark }}>{r.title}</div>
                    <div style={{ fontSize: 12, color: theme.textMuted }}>{r.sub}</div>
                  </div>
                  {role === r.id && <div style={{ marginLeft: "auto", width: 20, height: 20, borderRadius: "50%", background: theme.primary, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12 }}>✓</div>}
                </div>
              ))}
            </div>
            <Btn onClick={() => role && setStep(2)} style={{ width: "100%", padding: "14px", fontSize: 15, opacity: role ? 1 : 0.5 }}>Next →</Btn>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.dark, marginBottom: 6 }}>Apni details bharein</h2>
            <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>Sahi information dein</p>
            <label style={labelStyle}>Pura Naam</label>
            <input value={form.name} onChange={e => update("name", e.target.value)} placeholder="e.g. Talha Choudhary" style={inputStyle} />
            <label style={labelStyle}>Phone Number</label>
            <input value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="e.g. 03001234567" style={inputStyle} />
            <label style={labelStyle}>Email Address</label>
            <input value={form.email} onChange={e => update("email", e.target.value)} placeholder="e.g. talha@gmail.com" style={inputStyle} />
            <label style={labelStyle}>Password</label>
            <input type="password" value={form.password} onChange={e => update("password", e.target.value)} placeholder="Kam az kam 6 characters" style={inputStyle} />
            <label style={labelStyle}>City</label>
            <select value={form.city} onChange={e => update("city", e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
              <option value="">City choose karo</option>
              {["Lahore","Karachi","Islamabad","Rawalpindi","Faisalabad"].map(c => <option key={c}>{c}</option>)}
            </select>
            <div style={{ display: "flex", gap: 10 }}>
              <Btn variant="outline" onClick={() => setStep(1)} style={{ flex: 1, padding: "12px" }}>← Back</Btn>
              <Btn onClick={handleRegister} style={{ flex: 2, padding: "12px", fontSize: 15, opacity: loading ? 0.7 : 1 }}>
                {loading ? "Ban raha hai..." : "Account Banao ✓"}
              </Btn>
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <span style={{ fontSize: 13, color: theme.textMuted }}>Pehle se account hai? </span>
          <span onClick={() => setPage("login")} style={{ fontSize: 13, color: theme.primary, fontWeight: 600, cursor: "pointer" }}>Login Karein</span>
        </div>

      </div>
    </div>
  );
}

export default RegisterPage;

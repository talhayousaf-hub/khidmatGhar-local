import { useState } from "react";
import { theme } from "../data/data";
import Btn from "../components/Btn";

function BookingPage({ provider, setPage, location }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    date: "", time: "", problem: "",
    images: [], videos: [],
  });

  if (!provider) return null;

  const timeSlots = ["9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"];

  const inputStyle = {
    width: "100%", padding: "12px 16px", borderRadius: 10,
    border: "1.5px solid " + theme.borderMid, background: "#fff",
    color: theme.text, fontSize: 14, outline: "none",
    fontFamily: "Outfit, sans-serif", marginBottom: 12,
  };

  const labelStyle = {
    fontSize: 12, fontWeight: 600, color: theme.textMuted,
    marginBottom: 6, display: "block",
  };

  return (
    <div style={{ minHeight: "100vh", background: theme.bg }}>
      <div style={{ background: "#fff", padding: "16px 20px", borderBottom: "1px solid " + theme.border, display: "flex", alignItems: "center", gap: 14 }}>
        <button onClick={() => setPage("provider")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: theme.textMuted }}>←</button>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, color: theme.dark }}>Booking — {provider.name}</div>
          <div style={{ fontSize: 12, color: theme.textMuted }}>{provider.category} · {provider.price}</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 4, padding: "16px 20px 0" }}>
        {[1,2,3].map(s => (
          <div key={s} style={{ flex: 1, height: 4, borderRadius: 4, background: step >= s ? theme.primary : theme.border, transition: "all 0.3s" }} />
        ))}
      </div>

      <div style={{ padding: "20px 20px 100px" }}>

        {step === 1 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.dark, marginBottom: 4 }}>Date & Time</h2>
            <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>Apni convenient timing choose karo</p>
            <label style={labelStyle}>Tarikh (Date)</label>
            <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} style={inputStyle} min={new Date().toISOString().split("T")[0]} />
            <label style={labelStyle}>Waqt (Time)</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 20 }}>
              {timeSlots.map(t => (
                <button key={t} onClick={() => setForm(p => ({ ...p, time: t }))} style={{ padding: "10px 4px", borderRadius: 10, border: "1.5px solid " + (form.time === t ? theme.primary : theme.border), background: form.time === t ? theme.primaryGlow : "#fff", color: form.time === t ? theme.primary : theme.textMuted, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{t}</button>
              ))}
            </div>
            <Btn onClick={() => form.date && form.time && setStep(2)} style={{ width: "100%", padding: "14px", fontSize: 15, opacity: form.date && form.time ? 1 : 0.5 }}>Next →</Btn>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.dark, marginBottom: 4 }}>Problem & Location</h2>
            <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>Problem batao aur location set karo</p>

            <label style={labelStyle}>Problem Description</label>
            <textarea value={form.problem} onChange={e => setForm(p => ({ ...p, problem: e.target.value }))} placeholder="e.g. Bathroom mein pipe leak ho rahi hai..." style={{ ...inputStyle, height: 100, resize: "none" }} />

            <label style={labelStyle}>📍 Apni Location</label>
            <div onClick={() => setPage("map")} style={{ border: "2px dashed " + (location ? theme.primary : theme.borderMid), borderRadius: 12, padding: 16, marginBottom: 12, cursor: "pointer", background: location ? theme.primaryGlow : theme.surface, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 24 }}>🗺️</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: location ? theme.primary : theme.textMuted }}>
                  {location ? "Location Set ✅" : "Map se Location Choose Karo"}
                </div>
                {location && <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>{location.lat.toFixed(4)}, {location.lng.toFixed(4)}</div>}
                {location?.address && <div style={{ fontSize: 11, color: theme.textMuted }}>{location.address}</div>}
              </div>
            </div>

            <label style={labelStyle}>📸 Photos (Optional)</label>
            <div style={{ border: "2px dashed " + theme.borderMid, borderRadius: 12, padding: 20, textAlign: "center", marginBottom: 12, cursor: "pointer", background: theme.surface }} onClick={() => document.getElementById("imgInput").click()}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>📷</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: theme.primary }}>Photos Select Karo</div>
              <input id="imgInput" type="file" accept="image/*" multiple style={{ display: "none" }}
                onChange={e => {
                  const files = Array.from(e.target.files).map(f => URL.createObjectURL(f));
                  setForm(p => ({ ...p, images: [...p.images, ...files] }));
                }} />
            </div>
            {form.images.length > 0 && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                {form.images.map((img, i) => (
                  <div key={i} style={{ position: "relative" }}>
                    <img src={img} style={{ width: 72, height: 72, borderRadius: 10, objectFit: "cover", border: "2px solid " + theme.borderMid }} />
                    <button onClick={() => setForm(p => ({ ...p, images: p.images.filter((_, j) => j !== i) }))} style={{ position: "absolute", top: -6, right: -6, width: 20, height: 20, borderRadius: "50%", background: theme.danger, border: "none", color: "#fff", fontSize: 10, cursor: "pointer" }}>✕</button>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <Btn variant="outline" onClick={() => setStep(1)} style={{ flex: 1, padding: "12px" }}>← Back</Btn>
              <Btn onClick={() => setStep(3)} style={{ flex: 2, padding: "12px", fontSize: 15 }}>Review →</Btn>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.dark, marginBottom: 4 }}>Booking Confirm Karein</h2>
            <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>Sab details check karo</p>

            <div style={{ background: "#fff", borderRadius: 14, padding: 16, border: "1px solid " + theme.border, marginBottom: 12 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: provider.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 800, color: provider.color }}>{provider.avatar}</div>
                <div>
                  <div style={{ fontWeight: 700, color: theme.dark }}>{provider.name}</div>
                  <div style={{ fontSize: 12, color: theme.textMuted }}>{provider.category}</div>
                </div>
              </div>
            </div>

            {[
              { label: "📅 Date", value: form.date },
              { label: "🕐 Time", value: form.time },
              { label: "💰 Price", value: provider.price },
              { label: "📍 Location", value: location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : "Set nahi ki" },
              { label: "📸 Photos", value: form.images.length + " attached" },
            ].map(d => (
              <div key={d.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid " + theme.border }}>
                <span style={{ fontSize: 13, color: theme.textMuted }}>{d.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: theme.dark }}>{d.value}</span>
              </div>
            ))}

            {form.problem && (
              <div style={{ background: theme.surface, borderRadius: 10, padding: 12, marginTop: 12, border: "1px solid " + theme.border }}>
                <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 4 }}>Problem:</div>
                <div style={{ fontSize: 13, color: theme.dark }}>{form.problem}</div>
              </div>
            )}

            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <Btn variant="outline" onClick={() => setStep(2)} style={{ flex: 1, padding: "12px" }}>← Back</Btn>
              <Btn onClick={() => setPage("payment")} style={{ flex: 2, padding: "14px", fontSize: 15 }}>Confirm Booking ✓</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingPage;

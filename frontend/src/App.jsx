import { useState, useEffect } from "react";
import { theme } from "./data/data";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import ProviderPage from "./pages/ProviderPage";
import BookingsPage from "./pages/BookingsPage";
import ProfilePage from "./pages/ProfilePage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import BookingPage from "./pages/BookingPage";
import ChatPage from "./pages/ChatPage";
import ProviderDashboard from "./pages/ProviderDashboard";
import PaymentPage from "./pages/PaymentPage";
import MapPage from "./pages/MapPage";

function SideNav({ page, setPage, user, setUser }) {
  const tabs = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "search", icon: "🔍", label: "Search" },
    { id: "bookings", icon: "📅", label: "Bookings" },
    { id: "profile", icon: "👤", label: "Profile" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setPage("home");
  };

  return (
    <div style={{ width: 230, background: "linear-gradient(180deg, #1D4ED8 0%, #1E40AF 100%)", display: "flex", flexDirection: "column", padding: "28px 14px", gap: 6, position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 100 }}>
      <div style={{ marginBottom: 28, paddingLeft: 8 }}>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>🔧 KhidmatGar</div>
        <div style={{ fontSize: 11, color: "#BFDBFE", marginTop: 3 }}>Pakistan Ka #1 Service App</div>
      </div>
      {tabs.map(t => (
        <button key={t.id} onClick={() => setPage(t.id)} style={{ background: page === t.id ? "rgba(255,255,255,0.18)" : "transparent", border: "1px solid " + (page === t.id ? "rgba(255,255,255,0.3)" : "transparent"), borderRadius: 12, padding: "12px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, width: "100%" }}>
          <span style={{ fontSize: 18 }}>{t.icon}</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: page === t.id ? "#fff" : "#BFDBFE" }}>{t.label}</span>
        </button>
      ))}
      <div style={{ marginTop: "auto", borderTop: "1px solid rgba(255,255,255,0.15)", paddingTop: 14 }}>
        {user ? (
          <div>
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 10, padding: "10px 14px", marginBottom: 8 }}>
              <div style={{ fontSize: 11, color: "#BFDBFE" }}>Logged in as</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{user.name}</div>
              <div style={{ fontSize: 11, color: "#93C5FD" }}>{user.role}</div>
            </div>
            {user.role === "provider" && (
              <button onClick={() => setPage("dashboard")} style={{ width: "100%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, padding: "10px 14px", cursor: "pointer", color: "#fff", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>🔧 Dashboard</button>
            )}
            <button onClick={handleLogout} style={{ width: "100%", background: "#fff", border: "none", borderRadius: 10, padding: "10px 14px", cursor: "pointer", color: theme.primary, fontSize: 13, fontWeight: 700 }}>Logout</button>
          </div>
        ) : (
          <div>
            <button onClick={() => setPage("login")} style={{ width: "100%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, padding: "10px 14px", cursor: "pointer", color: "#fff", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Login</button>
            <button onClick={() => setPage("register")} style={{ width: "100%", background: "#fff", border: "none", borderRadius: 10, padding: "10px 14px", cursor: "pointer", color: theme.primary, fontSize: 13, fontWeight: 700 }}>Register</button>
          </div>
        )}
      </div>
    </div>
  );
}

function BottomNav({ page, setPage }) {
  const tabs = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "search", icon: "🔍", label: "Search" },
    { id: "bookings", icon: "📅", label: "Bookings" },
    { id: "profile", icon: "👤", label: "Profile" },
  ];
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", borderTop: "1px solid #DBEAFE", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", padding: "8px 0 12px", zIndex: 100 }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => setPage(t.id)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 0" }}>
          <div style={{ fontSize: 20, filter: page === t.id ? "none" : "grayscale(1) opacity(0.4)" }}>{t.icon}</div>
          <span style={{ fontSize: 10, fontWeight: 600, color: page === t.id ? "#1D4ED8" : "#94A3B8" }}>{t.label}</span>
          {page === t.id && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#1D4ED8" }} />}
        </button>
      ))}
    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const isAuthPage = page === "login" || page === "register";
  const isFullPage = page === "chat" || page === "map";

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage setPage={setPage} setSelectedProvider={setSelectedProvider} isMobile={isMobile} />;
      case "search": return <SearchPage setPage={setPage} setSelectedProvider={setSelectedProvider} isMobile={isMobile} />;
      case "provider": return <ProviderPage provider={selectedProvider} setPage={setPage} isMobile={isMobile} />;
      case "booking": return <BookingPage provider={selectedProvider} setPage={setPage} location={selectedLocation} />;
      case "chat": return <ChatPage provider={selectedProvider} setPage={setPage} />;
      case "payment": return <PaymentPage provider={selectedProvider} setPage={setPage} />;
      case "bookings": return <BookingsPage isMobile={isMobile} />;
      case "profile": return <ProfilePage isMobile={isMobile} user={user} />;
      case "register": return <RegisterPage setPage={setPage} setUser={setUser} />;
      case "login": return <LoginPage setPage={setPage} setUser={setUser} />;
      case "dashboard": return <ProviderDashboard setPage={setPage} />;
      case "map": return <MapPage setPage={setPage} onLocationSelect={setSelectedLocation} />;
      default: return <HomePage setPage={setPage} setSelectedProvider={setSelectedProvider} isMobile={isMobile} />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#EFF6FF" }}>
      {!isMobile && !isAuthPage && !isFullPage && <SideNav page={page} setPage={setPage} user={user} setUser={setUser} />}
      <div style={{ flex: 1, marginLeft: isMobile || isAuthPage || isFullPage ? 0 : 230, paddingBottom: isMobile && !isAuthPage && !isFullPage ? 70 : 0, overflowY: "auto", minHeight: "100vh" }}>
        {renderPage()}
      </div>
      {isMobile && !isAuthPage && !isFullPage && <BottomNav page={page} setPage={setPage} />}
    </div>
  );
}

export default App;

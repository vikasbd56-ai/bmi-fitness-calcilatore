import { useState, useEffect, useRef } from "react";

// ─── THEME ────────────────────────────────────────────────────────────────────
const T = {
  bg: "#0A0A0F",
  card: "#12121A",
  card2: "#1A1A28",
  accent: "#C8FF00",
  accentDim: "#9FCC00",
  purple: "#8B5CF6",
  pink: "#EC4899",
  blue: "#38BDF8",
  orange: "#FB923C",
  text: "#F0F0FF",
  textDim: "#8888AA",
  border: "#252535",
  red: "#FF4D6A",
  green: "#22D3A5",
};

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 22, color = T.text, style = {} }) => {
  const icons = {
    home: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75H15a.75.75 0 01-.75-.75v-5.25h-4.5V21a.75.75 0 01-.75.75H3.75A.75.75 0 013 21V9.75z" />
      </svg>
    ),
    bmi: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M12 7v5l3 3" />
      </svg>
    ),
    reels: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="12" cy="12" r="3" />
        <path strokeLinecap="round" d="M3 9h18M9 3v18" />
      </svg>
    ),
    upload: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v8M8 12l4-4 4 4" />
      </svg>
    ),
    profile: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <circle cx="12" cy="8" r="4" />
        <path strokeLinecap="round" d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
    heart: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
      </svg>
    ),
    heartFill: (
      <svg width={size} height={size} fill={T.red} viewBox="0 0 24 24">
        <path d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
      </svg>
    ),
    comment: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    share: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
    ),
    fire: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2c0 0-5 5-5 10a5 5 0 0010 0C17 7 12 2 12 2zm0 14a3 3 0 01-3-3c0-2 2-4 3-6 1 2 3 4 3 6a3 3 0 01-3 3z" />
      </svg>
    ),
    water: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M12 2L6 10a6 6 0 1012 0L12 2z" />
      </svg>
    ),
    bolt: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
        <path d="M13 2L4.5 13H11L10 22l8.5-11H13L13 2z" />
      </svg>
    ),
    plus: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2.5">
        <path strokeLinecap="round" d="M12 4v16M4 12h16" />
      </svg>
    ),
    check: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
    chart: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    send: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
    robot: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <rect x="3" y="8" width="18" height="13" rx="2" />
        <circle cx="9" cy="14" r="1.5" fill={color} />
        <circle cx="15" cy="14" r="1.5" fill={color} />
        <path strokeLinecap="round" d="M9 19h6M12 8V4M8 4h8" />
      </svg>
    ),
    eye: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <path strokeLinecap="round" d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    eyeOff: (
      <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
        <path strokeLinecap="round" d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M1 1l22 22" />
      </svg>
    ),
  };
  return <span style={style}>{icons[name] || null}</span>;
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Bebas+Neue&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #000; }
  ::-webkit-scrollbar { width: 0; }
  input, textarea { outline: none; border: none; background: transparent; }
  button { cursor: pointer; border: none; background: transparent; }

  @keyframes fadeIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.06); } }
  @keyframes shimmer { 0% { background-position: -400px 0; } 100% { background-position: 400px 0; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
  @keyframes floatUp { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(-60px); } }

  .fade-in { animation: fadeIn 0.5s ease forwards; }
  .pulse { animation: pulse 2s infinite; }
  .slide-up { animation: slideUp 0.4s ease forwards; }

  .gradient-text {
    background: linear-gradient(135deg, ${T.accent}, ${T.blue});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .shimmer {
    background: linear-gradient(90deg, ${T.card} 25%, ${T.card2} 50%, ${T.card} 75%);
    background-size: 400px 100%;
    animation: shimmer 1.5s infinite;
  }
`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function calcBMI(h, w) {
  if (!h || !w) return null;
  const hm = h / 100;
  return (w / (hm * hm)).toFixed(1);
}
function bmiCategory(bmi) {
  if (bmi < 18.5) return { label: "Underweight", color: T.blue };
  if (bmi < 25) return { label: "Normal", color: T.green };
  if (bmi < 30) return { label: "Overweight", color: T.orange };
  return { label: "Obese", color: T.red };
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

const Pill = ({ children, color = T.accent, onClick, active }) => (
  <button
    onClick={onClick}
    style={{
      padding: "8px 18px",
      borderRadius: 99,
      border: `1.5px solid ${active ? color : T.border}`,
      background: active ? color + "22" : "transparent",
      color: active ? color : T.textDim,
      fontSize: 13,
      fontFamily: "Space Grotesk",
      fontWeight: 600,
      transition: "all 0.2s",
    }}
  >
    {children}
  </button>
);

const Card = ({ children, style = {}, gradient }) => (
  <div
    style={{
      background: gradient || T.card,
      borderRadius: 20,
      padding: 20,
      border: `1px solid ${T.border}`,
      ...style,
    }}
  >
    {children}
  </div>
);

const Input = ({ label, value, onChange, placeholder, unit, type = "number" }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ color: T.textDim, fontSize: 12, fontWeight: 600, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>
      {label}
    </div>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        background: T.card2,
        borderRadius: 14,
        border: `1.5px solid ${T.border}`,
        padding: "0 16px",
        transition: "border-color 0.2s",
      }}
    >
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1,
          padding: "14px 0",
          color: T.text,
          fontSize: 16,
          fontFamily: "Space Grotesk",
          fontWeight: 500,
        }}
      />
      {unit && <span style={{ color: T.textDim, fontSize: 14, fontWeight: 600 }}>{unit}</span>}
    </div>
  </div>
);

const GradBtn = ({ children, onClick, style = {}, gradient }) => (
  <button
    onClick={onClick}
    style={{
      width: "100%",
      padding: "16px",
      borderRadius: 16,
      background: gradient || `linear-gradient(135deg, ${T.accent}, ${T.accentDim})`,
      color: "#000",
      fontSize: 16,
      fontWeight: 700,
      fontFamily: "Space Grotesk",
      letterSpacing: 0.5,
      transition: "transform 0.15s, opacity 0.15s",
      ...style,
    }}
    onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.97)")}
    onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
  >
    {children}
  </button>
);

// ─── SCREENS ──────────────────────────────────────────────────────────────────

// LOGIN / SIGNUP
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin({ name: name || "FitUser", email }); }, 1200);
  };

  return (
    <div style={{ minHeight: "100%", background: T.bg, display: "flex", flexDirection: "column", padding: 24, position: "relative", overflow: "hidden" }}>
      {/* BG decoration */}
      <div style={{ position: "absolute", top: -80, right: -80, width: 260, height: 260, borderRadius: "50%", background: `radial-gradient(circle, ${T.accent}22 0%, transparent 70%)` }} />
      <div style={{ position: "absolute", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%", background: `radial-gradient(circle, ${T.purple}22 0%, transparent 70%)` }} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 56, fontFamily: "Bebas Neue", letterSpacing: 4, lineHeight: 1 }}>
            <span className="gradient-text">FIT</span>
            <span style={{ color: T.text }}>PULSE</span>
          </div>
          <div style={{ color: T.textDim, fontSize: 14, marginTop: 8, fontWeight: 500 }}>Your Premium Fitness Companion</div>
        </div>

        {/* Toggle */}
        <div style={{ display: "flex", background: T.card, borderRadius: 14, padding: 4, marginBottom: 28 }}>
          {["login", "signup"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                flex: 1, padding: "10px", borderRadius: 11,
                background: mode === m ? T.accent : "transparent",
                color: mode === m ? "#000" : T.textDim,
                fontFamily: "Space Grotesk", fontWeight: 700, fontSize: 14,
                textTransform: "capitalize", transition: "all 0.2s",
              }}
            >
              {m === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        <div className="fade-in" key={mode}>
          {mode === "signup" && (
            <Input label="Full Name" value={name} onChange={setName} placeholder="John Doe" type="text" />
          )}
          <Input label="Email" value={email} onChange={setEmail} placeholder="you@fitpulse.app" type="email" />

          <div style={{ marginBottom: 24 }}>
            <div style={{ color: T.textDim, fontSize: 12, fontWeight: 600, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>Password</div>
            <div style={{ display: "flex", alignItems: "center", background: T.card2, borderRadius: 14, border: `1.5px solid ${T.border}`, padding: "0 16px" }}>
              <input
                type={showPass ? "text" : "password"}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="••••••••"
                style={{ flex: 1, padding: "14px 0", color: T.text, fontSize: 16, fontFamily: "Space Grotesk" }}
              />
              <button onClick={() => setShowPass(!showPass)}>
                <Icon name={showPass ? "eye" : "eyeOff"} color={T.textDim} size={18} />
              </button>
            </div>
          </div>

          {mode === "login" && (
            <div style={{ textAlign: "right", marginBottom: 24, color: T.accent, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Forgot password?
            </div>
          )}

          <GradBtn onClick={handle}>
            {loading ? (
              <span style={{ display: "inline-block", width: 20, height: 20, border: "2px solid #000", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
            ) : mode === "login" ? "Sign In" : "Create Account"}
          </GradBtn>

          <div style={{ textAlign: "center", marginTop: 20, color: T.textDim, fontSize: 13 }}>
            Or continue with
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            {["Google", "Apple"].map((p) => (
              <button
                key={p}
                onClick={handle}
                style={{
                  flex: 1, padding: "13px", borderRadius: 14,
                  background: T.card2, border: `1.5px solid ${T.border}`,
                  color: T.text, fontFamily: "Space Grotesk", fontWeight: 600, fontSize: 14,
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// HOME SCREEN
function HomeScreen({ user }) {
  const [water, setWater] = useState(4);
  const [tipIdx, setTipIdx] = useState(0);
  const tips = [
    { icon: "🏃", text: "30 min of cardio daily reduces heart disease risk by 35%." },
    { icon: "💧", text: "Drink water before meals to reduce calorie intake by ~13%." },
    { icon: "🥗", text: "Eating protein-rich breakfast keeps you full for longer." },
    { icon: "😴", text: "7-9 hours of sleep is essential for muscle recovery." },
    { icon: "🧘", text: "10 min meditation daily reduces cortisol (stress) by 20%." },
  ];

  useEffect(() => {
    const t = setInterval(() => setTipIdx((i) => (i + 1) % tips.length), 3000);
    return () => clearInterval(t);
  }, []);

  const stats = [
    { label: "Calories", val: "1,840", target: "2,200", icon: "fire", color: T.orange },
    { label: "Steps", val: "7,432", target: "10K", icon: "bolt", color: T.accent },
    { label: "Workout", val: "45 min", target: "60 min", icon: "heart", color: T.pink },
  ];

  return (
    <div style={{ padding: "24px 20px 16px", animation: "fadeIn 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <div style={{ color: T.textDim, fontSize: 13, fontWeight: 500 }}>Good morning 👋</div>
          <div style={{ color: T.text, fontSize: 24, fontWeight: 700, fontFamily: "Bebas Neue", letterSpacing: 2 }}>
            {user?.name || "Athlete"}
          </div>
        </div>
        <div style={{
          width: 48, height: 48, borderRadius: "50%",
          background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20, fontWeight: 700, color: "#000"
        }}>
          {(user?.name || "F")[0].toUpperCase()}
        </div>
      </div>

      {/* Hero Card */}
      <Card style={{ marginBottom: 20, overflow: "hidden", position: "relative" }}
        gradient={`linear-gradient(135deg, #1A2A0A 0%, #0F1F1F 100%)`}>
        <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, borderRadius: "50%", background: T.accent + "15" }} />
        <div style={{ fontSize: 12, color: T.accent, fontWeight: 700, letterSpacing: 2, marginBottom: 8, textTransform: "uppercase" }}>
          Daily Health Tip
        </div>
        <div key={tipIdx} style={{ fontSize: 28, marginBottom: 6, animation: "fadeIn 0.4s ease" }}>
          {tips[tipIdx].icon}
        </div>
        <div key={tipIdx + "t"} style={{ color: T.text, fontSize: 15, lineHeight: 1.6, fontWeight: 500, animation: "fadeIn 0.4s ease" }}>
          {tips[tipIdx].text}
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
          {tips.map((_, i) => (
            <div key={i} style={{
              width: i === tipIdx ? 20 : 6, height: 6, borderRadius: 3,
              background: i === tipIdx ? T.accent : T.border,
              transition: "all 0.3s",
            }} />
          ))}
        </div>
      </Card>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
        {stats.map((s) => (
          <Card key={s.label} style={{ padding: 14, textAlign: "center" }}>
            <Icon name={s.icon} size={20} color={s.color} />
            <div style={{ color: T.text, fontSize: 16, fontWeight: 700, marginTop: 6 }}>{s.val}</div>
            <div style={{ color: T.textDim, fontSize: 10, fontWeight: 600, marginTop: 2 }}>{s.label}</div>
            <div style={{ color: s.color, fontSize: 10, marginTop: 2 }}>/{s.target}</div>
          </Card>
        ))}
      </div>

      {/* Water Tracker */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="water" size={20} color={T.blue} />
            <div>
              <div style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>Water Intake</div>
              <div style={{ color: T.textDim, fontSize: 12 }}>{water} of 8 glasses</div>
            </div>
          </div>
          <div style={{ color: T.blue, fontSize: 22, fontWeight: 700 }}>{Math.round((water / 8) * 100)}%</div>
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              onClick={() => setWater(i + 1)}
              style={{
                flex: 1, height: 36, borderRadius: 8,
                background: i < water ? T.blue : T.card2,
                border: `1.5px solid ${i < water ? T.blue : T.border}`,
                cursor: "pointer", transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              {i < water && <span style={{ fontSize: 14 }}>💧</span>}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <GradBtn gradient={`linear-gradient(135deg, ${T.blue}, #0284C7)`} onClick={() => setWater(Math.min(8, water + 1))} style={{ flex: 1, padding: "10px" }}>
            + Add Glass
          </GradBtn>
          <button onClick={() => setWater(Math.max(0, water - 1))}
            style={{ padding: "10px 18px", borderRadius: 12, background: T.card2, color: T.textDim, fontFamily: "Space Grotesk", fontWeight: 600, fontSize: 14 }}>
            −
          </button>
        </div>
      </Card>

      {/* Calories Card */}
      <Card gradient={`linear-gradient(135deg, #1F1200 0%, #0F0A00 100%)`} style={{ marginBottom: 8 }}>
        <div style={{ color: T.orange, fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>
          🔥 Calorie Summary
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          {[{ l: "Goal", v: "2,200" }, { l: "Eaten", v: "1,840" }, { l: "Burned", v: "420" }, { l: "Remaining", v: "780" }].map((x) => (
            <div key={x.l} style={{ textAlign: "center" }}>
              <div style={{ color: T.text, fontSize: 16, fontWeight: 700 }}>{x.v}</div>
              <div style={{ color: T.textDim, fontSize: 10, marginTop: 2 }}>{x.l}</div>
            </div>
          ))}
        </div>
        <div style={{ height: 8, background: T.card2, borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: "84%", background: `linear-gradient(90deg, ${T.orange}, ${T.red})`, borderRadius: 99, transition: "width 1s ease" }} />
        </div>
      </Card>
    </div>
  );
}

// BMI SCREEN
function BMIScreen() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const suggestions = {
    Underweight: {
      health: "You're below a healthy weight. Focus on nutrient-dense foods and strength training.",
      diet: ["High-protein meals (chicken, eggs, legumes)", "Healthy fats (avocado, nuts, olive oil)", "Complex carbs (oats, brown rice, quinoa)", "Eat 5–6 small meals daily"],
      exercise: ["Strength training 3–4x/week", "Avoid excessive cardio", "Focus on compound lifts"],
    },
    Normal: {
      health: "You're at a healthy weight! Maintain with balanced diet and regular exercise.",
      diet: ["Lean proteins + vegetables", "Whole grains & fruits", "Stay hydrated (2–3L/day)", "Limit processed foods"],
      exercise: ["Cardio + strength combo", "HIIT 2–3x/week", "Flexibility & yoga"],
    },
    Overweight: {
      health: "Slightly above healthy range. Small lifestyle changes make a big difference!",
      diet: ["Caloric deficit of 300–500 kcal/day", "High fiber vegetables", "Cut sugar & refined carbs", "Intermittent fasting (16:8)"],
      exercise: ["Cardio 4–5x/week", "Walking 8,000+ steps/day", "Resistance training 2x/week"],
    },
    Obese: {
      health: "Consult a healthcare provider. Gradual weight loss is safest and most sustainable.",
      diet: ["Strict caloric tracking", "Increase vegetable intake", "Cut alcohol & sugary drinks", "Work with a nutritionist"],
      exercise: ["Start with low-impact (walking, swimming)", "Build up gradually", "Medical supervision recommended"],
    },
  };

  const calculate = () => {
    if (!height || !weight || !age) return;
    setLoading(true);
    setTimeout(() => {
      const bmi = calcBMI(height, weight);
      const cat = bmiCategory(parseFloat(bmi));
      setResult({ bmi, cat, sug: suggestions[cat.label] });
      setLoading(false);
    }, 800);
  };

  const bmiVal = result ? parseFloat(result.bmi) : 0;
  const gaugeAngle = result ? Math.min(180, Math.max(0, ((bmiVal - 10) / 30) * 180)) : 0;

  return (
    <div style={{ padding: "24px 20px 16px", animation: "fadeIn 0.4s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ color: T.textDim, fontSize: 13, fontWeight: 500 }}>Body Mass Index</div>
        <div style={{ color: T.text, fontSize: 28, fontWeight: 700, fontFamily: "Bebas Neue", letterSpacing: 2 }}>BMI CALCULATOR</div>
      </div>

      <Input label="Height" value={height} onChange={setHeight} placeholder="175" unit="cm" />
      <Input label="Weight" value={weight} onChange={setWeight} placeholder="70" unit="kg" />
      <Input label="Age" value={age} onChange={setAge} placeholder="25" unit="yrs" />

      {/* Gender */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: T.textDim, fontSize: 12, fontWeight: 600, marginBottom: 10, letterSpacing: 1, textTransform: "uppercase" }}>Gender</div>
        <div style={{ display: "flex", gap: 10 }}>
          {[{ v: "male", e: "♂️", l: "Male" }, { v: "female", e: "♀️", l: "Female" }].map((g) => (
            <button
              key={g.v}
              onClick={() => setGender(g.v)}
              style={{
                flex: 1, padding: "14px", borderRadius: 14,
                background: gender === g.v ? T.accent + "20" : T.card2,
                border: `2px solid ${gender === g.v ? T.accent : T.border}`,
                color: gender === g.v ? T.accent : T.textDim,
                fontFamily: "Space Grotesk", fontWeight: 700, fontSize: 15,
                transition: "all 0.2s",
              }}
            >
              {g.e} {g.l}
            </button>
          ))}
        </div>
      </div>

      <GradBtn onClick={calculate} style={{ marginBottom: 24 }}>
        {loading ? (
          <span style={{ display: "inline-block", width: 20, height: 20, border: "2px solid #000", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
        ) : "Calculate BMI ⚡"}
      </GradBtn>

      {result && (
        <div className="slide-up">
          {/* Gauge */}
          <Card style={{ marginBottom: 16, textAlign: "center", padding: "24px 20px" }}>
            <div style={{ position: "relative", width: 180, height: 100, margin: "0 auto 12px" }}>
              <svg viewBox="0 0 180 100" width="180" height="100">
                <defs>
                  <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={T.blue} />
                    <stop offset="33%" stopColor={T.green} />
                    <stop offset="66%" stopColor={T.orange} />
                    <stop offset="100%" stopColor={T.red} />
                  </linearGradient>
                </defs>
                <path d="M 10 90 A 80 80 0 0 1 170 90" fill="none" stroke={T.border} strokeWidth="14" strokeLinecap="round" />
                <path d="M 10 90 A 80 80 0 0 1 170 90" fill="none" stroke="url(#gaugeGrad)" strokeWidth="14" strokeLinecap="round" />
                <line
                  x1="90" y1="90"
                  x2={90 + 65 * Math.cos(Math.PI - (gaugeAngle * Math.PI) / 180)}
                  y2={90 - 65 * Math.sin((gaugeAngle * Math.PI) / 180 - Math.PI)}
                  stroke={result.cat.color} strokeWidth="3" strokeLinecap="round"
                />
                <circle cx="90" cy="90" r="6" fill={result.cat.color} />
              </svg>
            </div>
            <div style={{ fontSize: 52, fontFamily: "Bebas Neue", letterSpacing: 2, color: result.cat.color, lineHeight: 1 }}>
              {result.bmi}
            </div>
            <div style={{ color: T.text, fontSize: 16, fontWeight: 700, marginTop: 4 }}>
              {result.cat.label}
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 16 }}>
              {[{ l: "Underweight", r: "< 18.5", c: T.blue }, { l: "Normal", r: "18.5–25", c: T.green }, { l: "Overweight", r: "25–30", c: T.orange }, { l: "Obese", r: "> 30", c: T.red }].map((x) => (
                <div key={x.l} style={{ textAlign: "center" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: x.c, margin: "0 auto 4px" }} />
                  <div style={{ color: T.textDim, fontSize: 9, fontWeight: 600 }}>{x.l}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Health suggestion */}
          <Card style={{ marginBottom: 12, borderLeft: `4px solid ${result.cat.color}` }}>
            <div style={{ color: result.cat.color, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Health Insight</div>
            <div style={{ color: T.text, fontSize: 14, lineHeight: 1.7 }}>{result.sug.health}</div>
          </Card>

          {/* Diet recs */}
          <Card style={{ marginBottom: 12 }}>
            <div style={{ color: T.accent, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>🥗 Diet Recommendations</div>
            {result.sug.diet.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: T.accent + "20", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name="check" size={12} color={T.accent} />
                </div>
                <div style={{ color: T.text, fontSize: 14, lineHeight: 1.4 }}>{d}</div>
              </div>
            ))}
          </Card>

          {/* Exercise */}
          <Card style={{ marginBottom: 8 }}>
            <div style={{ color: T.purple, fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>💪 Exercise Plan</div>
            {result.sug.exercise.map((e, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: T.purple + "20", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name="bolt" size={12} color={T.purple} />
                </div>
                <div style={{ color: T.text, fontSize: 14, lineHeight: 1.4 }}>{e}</div>
              </div>
            ))}
          </Card>
        </div>
      )}
    </div>
  );
}

// REELS SCREEN
function ReelsScreen() {
  const reels = [
    { id: 1, user: "coach_mike", avatar: "💪", caption: "5 min morning HIIT — no equipment needed! Feel the burn 🔥", workout: "Full Body HIIT", duration: "0:47", gradient: "linear-gradient(180deg, #0A2A1A 0%, #001508 100%)", emoji: "🏋️", likes: 4821, comments: 342 },
    { id: 2, user: "yogawithsara", avatar: "🧘", caption: "60-sec stretch to fix your posture after sitting all day 🌅", workout: "Flexibility Flow", duration: "1:02", gradient: "linear-gradient(180deg, #1A0A2A 0%, #080015 100%)", emoji: "🌿", likes: 3109, comments: 218 },
    { id: 3, user: "run_faster", avatar: "🏃", caption: "Sprint intervals that ACTUALLY work. Try this 4-week plan! ⚡", workout: "Cardio Sprint", duration: "0:58", gradient: "linear-gradient(180deg, #2A1A0A 0%, #150800 100%)", emoji: "🏃", likes: 6240, comments: 503 },
    { id: 4, user: "calisthenics_pro", avatar: "🤸", caption: "Master the pull-up — from 0 to 20 reps in 8 weeks. Progression shown 💯", workout: "Upper Body", duration: "1:15", gradient: "linear-gradient(180deg, #0A1A2A 0%, #000F1A 100%)", emoji: "🤸", likes: 8873, comments: 721 },
  ];

  const [liked, setLiked] = useState({});
  const [currentReel, setCurrentReel] = useState(0);
  const [likeAnim, setLikeAnim] = useState({});

  const toggleLike = (id) => {
    setLiked((p) => ({ ...p, [id]: !p[id] }));
    setLikeAnim((p) => ({ ...p, [id]: true }));
    setTimeout(() => setLikeAnim((p) => ({ ...p, [id]: false })), 700);
  };

  const reel = reels[currentReel];

  return (
    <div style={{ height: "100%", background: "#000", position: "relative", overflow: "hidden" }}>
      {/* Video area */}
      <div style={{ height: "calc(100% - 0px)", background: reel.gradient, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", position: "relative", transition: "background 0.5s" }}>
        {/* Fake video bg */}
        <div style={{ fontSize: 80, animation: "pulse 3s infinite" }}>{reel.emoji}</div>
        <div style={{ marginTop: 12, color: T.accent, fontSize: 13, fontWeight: 700, letterSpacing: 1 }}>{reel.workout}</div>
        <div style={{ color: T.textDim, fontSize: 12, marginTop: 4 }}>▶ {reel.duration}</div>

        {/* Play button */}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: 24, marginLeft: 4 }}>▶</span>
          </div>
        </div>

        {/* Double-tap like anim */}
        {likeAnim[reel.id] && (
          <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translateX(-50%)", animation: "floatUp 0.7s ease forwards", pointerEvents: "none" }}>
            <span style={{ fontSize: 60 }}>❤️</span>
          </div>
        )}

        {/* Top overlay */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "20px 16px", background: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 100%)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ color: T.text, fontSize: 18, fontFamily: "Bebas Neue", letterSpacing: 2 }}>FITPULSE REELS</div>
            <button style={{ background: T.accent, color: "#000", padding: "6px 14px", borderRadius: 99, fontSize: 12, fontWeight: 700, fontFamily: "Space Grotesk" }}>
              LIVE
            </button>
          </div>
        </div>

        {/* Bottom overlay */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0 16px 20px", background: "linear-gradient(0deg, rgba(0,0,0,0.85) 0%, transparent 100%)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div style={{ flex: 1, marginRight: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: T.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                  {reel.avatar}
                </div>
                <div style={{ color: T.text, fontWeight: 700, fontSize: 14 }}>@{reel.user}</div>
                <button style={{ background: "transparent", border: `1px solid ${T.text}`, borderRadius: 6, padding: "3px 10px", color: T.text, fontFamily: "Space Grotesk", fontWeight: 600, fontSize: 11 }}>
                  Follow
                </button>
              </div>
              <div style={{ color: T.text, fontSize: 13, lineHeight: 1.5 }}>{reel.caption}</div>
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "center" }}>
              <button onClick={() => toggleLike(reel.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <Icon name={liked[reel.id] ? "heartFill" : "heart"} size={28} color={liked[reel.id] ? T.red : T.text} />
                <span style={{ color: T.text, fontSize: 12, fontWeight: 600 }}>{liked[reel.id] ? reel.likes + 1 : reel.likes}</span>
              </button>
              <button style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <Icon name="comment" size={28} color={T.text} />
                <span style={{ color: T.text, fontSize: 12, fontWeight: 600 }}>{reel.comments}</span>
              </button>
              <button style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <Icon name="share" size={28} color={T.text} />
                <span style={{ color: T.text, fontSize: 12, fontWeight: 600 }}>Share</span>
              </button>
            </div>
          </div>

          {/* Reel dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 16 }}>
            {reels.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentReel(i)}
                style={{ width: i === currentReel ? 24 : 6, height: 6, borderRadius: 3, background: i === currentReel ? T.accent : "rgba(255,255,255,0.3)", transition: "all 0.3s" }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// UPLOAD SCREEN
function UploadScreen() {
  const [caption, setCaption] = useState("");
  const [posts, setPosts] = useState([]);
  const [type, setType] = useState("photo");
  const [posted, setPosted] = useState(false);

  const addPost = () => {
    if (!caption.trim()) return;
    const emojis = ["🏋️", "🏃", "🧘", "🤸", "💪", "🏊", "⚽", "🚴"];
    setPosts((p) => [{ id: Date.now(), caption, type, emoji: emojis[Math.floor(Math.random() * emojis.length)], likes: 0 }, ...p]);
    setCaption("");
    setPosted(true);
    setTimeout(() => setPosted(false), 2500);
  };

  return (
    <div style={{ padding: "24px 20px 16px", animation: "fadeIn 0.4s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ color: T.textDim, fontSize: 13, fontWeight: 500 }}>Share Your Progress</div>
        <div style={{ color: T.text, fontSize: 28, fontWeight: 700, fontFamily: "Bebas Neue", letterSpacing: 2 }}>NEW POST</div>
      </div>

      {/* Upload Box */}
      <div style={{ height: 180, background: T.card, borderRadius: 20, border: `2px dashed ${T.border}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginBottom: 20, cursor: "pointer", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${T.accent}08, ${T.purple}08)` }} />
        <Icon name="plus" size={36} color={T.accent} />
        <div style={{ color: T.text, fontWeight: 700, marginTop: 12, fontSize: 15 }}>Tap to Upload</div>
        <div style={{ color: T.textDim, fontSize: 12, marginTop: 4 }}>Photos, videos, GIFs</div>
        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          {["📷 Photo", "🎥 Video", "🎬 Reel"].map((x) => (
            <span key={x} style={{ fontSize: 11, color: T.textDim, background: T.card2, padding: "4px 10px", borderRadius: 99, fontWeight: 600 }}>{x}</span>
          ))}
        </div>
      </div>

      {/* Type Select */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["photo", "video", "reel"].map((t) => (
          <Pill key={t} active={type === t} onClick={() => setType(t)} color={T.accent}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </Pill>
        ))}
      </div>

      {/* Caption */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ color: T.textDim, fontSize: 12, fontWeight: 600, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>Caption</div>
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Write something motivational... 💪"
          rows={3}
          style={{
            width: "100%", padding: "14px 16px", borderRadius: 14, background: T.card2,
            border: `1.5px solid ${T.border}`, color: T.text, fontSize: 15, fontFamily: "Space Grotesk",
            resize: "none", lineHeight: 1.6,
          }}
        />
      </div>

      {posted && (
        <div className="slide-up" style={{ background: T.green + "20", border: `1px solid ${T.green}`, borderRadius: 12, padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
          <Icon name="check" color={T.green} size={18} />
          <span style={{ color: T.green, fontWeight: 700, fontSize: 14 }}>Posted successfully!</span>
        </div>
      )}

      <GradBtn onClick={addPost}>Share Post 🚀</GradBtn>

      {/* Recent Posts */}
      {posts.length > 0 && (
        <div style={{ marginTop: 28 }}>
          <div style={{ color: T.textDim, fontSize: 12, fontWeight: 700, letterSpacing: 2, marginBottom: 14, textTransform: "uppercase" }}>Your Recent Posts</div>
          {posts.map((p) => (
            <Card key={p.id} style={{ marginBottom: 12, display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: 12, background: `linear-gradient(135deg, ${T.accent}30, ${T.purple}30)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
                {p.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: T.text, fontSize: 13, lineHeight: 1.5 }}>{p.caption}</div>
                <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
                  <span style={{ color: T.textDim, fontSize: 11, fontWeight: 600, textTransform: "uppercase" }}>{p.type}</span>
                  <span style={{ color: T.accent, fontSize: 11, fontWeight: 600 }}>❤️ {p.likes} likes</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// PROFILE SCREEN
function ProfileScreen({ user }) {
  const bmiHistory = [22.1, 23.4, 22.8, 24.1, 23.7, 22.9, 22.3];
  const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];
  const maxBMI = Math.max(...bmiHistory);
  const minBMI = Math.min(...bmiHistory);

  const posts = [
    { e: "🏋️", t: "Leg Day" }, { e: "🏃", t: "5K Run" }, { e: "🧘", t: "Yoga" },
    { e: "💪", t: "Arms" }, { e: "🤸", t: "HIIT" }, { e: "🏊", t: "Swim" },
  ];

  return (
    <div style={{ padding: "24px 20px 16px", animation: "fadeIn 0.4s ease" }}>
      {/* Avatar + Stats */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`, margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 700, color: "#000", border: `3px solid ${T.bg}`, boxShadow: `0 0 0 3px ${T.accent}` }}>
          {(user?.name || "F")[0]}
        </div>
        <div style={{ color: T.text, fontSize: 20, fontWeight: 700 }}>{user?.name || "FitUser"}</div>
        <div style={{ color: T.textDim, fontSize: 13, marginTop: 2 }}>{user?.email || "fit@pulse.app"}</div>
        <GradBtn style={{ maxWidth: 160, margin: "12px auto 0", padding: "10px" }}>Edit Profile</GradBtn>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
        {[{ l: "Posts", v: "6" }, { l: "Followers", v: "1.2K" }, { l: "Following", v: "384" }].map((s) => (
          <Card key={s.l} style={{ textAlign: "center", padding: "14px 8px" }}>
            <div style={{ color: T.text, fontSize: 20, fontWeight: 700 }}>{s.v}</div>
            <div style={{ color: T.textDim, fontSize: 11, marginTop: 2, fontWeight: 600 }}>{s.l}</div>
          </Card>
        ))}
      </div>

      {/* BMI History Chart */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ color: T.text, fontWeight: 700, fontSize: 15 }}>BMI History</div>
          <div style={{ color: T.accent, fontSize: 12, fontWeight: 700 }}>Last 7 months</div>
        </div>
        {/* Chart */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 80, marginBottom: 8 }}>
          {bmiHistory.map((v, i) => {
            const h = ((v - minBMI + 1) / (maxBMI - minBMI + 2)) * 70 + 10;
            const isLast = i === bmiHistory.length - 1;
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                {isLast && <div style={{ color: T.accent, fontSize: 9, fontWeight: 700 }}>{v}</div>}
                <div style={{
                  width: "100%", height: h, borderRadius: 6,
                  background: isLast ? `linear-gradient(180deg, ${T.accent}, ${T.accentDim})` : T.card2,
                  border: `1px solid ${isLast ? T.accent : T.border}`,
                  transition: "height 0.5s ease",
                }} />
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {months.map((m) => (
            <div key={m} style={{ flex: 1, textAlign: "center", color: T.textDim, fontSize: 10, fontWeight: 600 }}>{m}</div>
          ))}
        </div>
      </Card>

      {/* Fitness Progress */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ color: T.text, fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Fitness Progress</div>
        {[
          { l: "Strength", v: 72, c: T.orange },
          { l: "Cardio", v: 85, c: T.blue },
          { l: "Flexibility", v: 58, c: T.purple },
          { l: "Nutrition", v: 68, c: T.green },
        ].map((p) => (
          <div key={p.l} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <div style={{ color: T.text, fontSize: 13, fontWeight: 600 }}>{p.l}</div>
              <div style={{ color: p.c, fontSize: 13, fontWeight: 700 }}>{p.v}%</div>
            </div>
            <div style={{ height: 6, background: T.card2, borderRadius: 99, overflow: "hidden" }}>
              <div style={{ width: `${p.v}%`, height: "100%", background: p.c, borderRadius: 99, transition: "width 1s ease" }} />
            </div>
          </div>
        ))}
      </Card>

      {/* Posts Grid */}
      <div style={{ marginBottom: 8 }}>
        <div style={{ color: T.textDim, fontSize: 12, fontWeight: 700, letterSpacing: 2, marginBottom: 14, textTransform: "uppercase" }}>Your Posts</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {posts.map((p, i) => (
            <div key={i} style={{ aspectRatio: "1", borderRadius: 14, background: `linear-gradient(135deg, ${T.card2}, ${T.card})`, border: `1px solid ${T.border}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
              <div style={{ fontSize: 28 }}>{p.e}</div>
              <div style={{ color: T.textDim, fontSize: 10, fontWeight: 600 }}>{p.t}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// AI CHATBOT (floating)
function AIChatbot({ onClose }) {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! I'm FitAI 🤖 Ask me anything about fitness, diet, or health!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  const presets = ["Diet for weight loss", "Best cardio exercises", "How to build muscle", "Improve my sleep"];

  const send = async (msg) => {
    const text = msg || input.trim();
    if (!text) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: "You are FitAI, a friendly fitness and nutrition coach inside the FitPulse app. Give concise, practical, motivating advice. Use emojis naturally. Keep responses under 100 words.",
          messages: [{ role: "user", content: text }],
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Sorry, couldn't get a response right now.";
      setMessages((m) => [...m, { role: "bot", text: reply }]);
    } catch {
      setMessages((m) => [...m, { role: "bot", text: "Connection error. Try again! 💪" }]);
    }
    setLoading(false);
  };

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  return (
    <div style={{ position: "absolute", inset: 0, background: T.bg, zIndex: 100, display: "flex", flexDirection: "column", animation: "slideUp 0.3s ease" }}>
      {/* Header */}
      <div style={{ padding: "20px 20px 16px", background: T.card, borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${T.purple}, ${T.pink})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="robot" size={20} color="#fff" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ color: T.text, fontWeight: 700 }}>FitAI Coach</div>
          <div style={{ color: T.green, fontSize: 11, fontWeight: 600 }}>● Online</div>
        </div>
        <button onClick={onClose} style={{ color: T.textDim, fontSize: 22, fontWeight: 300 }}>✕</button>
      </div>

      {/* Presets */}
      <div style={{ padding: "12px 16px", display: "flex", gap: 8, overflowX: "auto", borderBottom: `1px solid ${T.border}` }}>
        {presets.map((p) => (
          <button key={p} onClick={() => send(p)} style={{
            padding: "6px 14px", borderRadius: 99, background: T.card2, border: `1px solid ${T.border}`,
            color: T.textDim, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", fontFamily: "Space Grotesk",
          }}>{p}</button>
        ))}
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            {m.role === "bot" && (
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: `linear-gradient(135deg, ${T.purple}, ${T.pink})`, display: "flex", alignItems: "center", justifyContent: "center", marginRight: 8, flexShrink: 0, alignSelf: "flex-end" }}>
                <Icon name="robot" size={14} color="#fff" />
              </div>
            )}
            <div style={{
              maxWidth: "78%", padding: "12px 16px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              background: m.role === "user" ? `linear-gradient(135deg, ${T.accent}, ${T.accentDim})` : T.card2,
              color: m.role === "user" ? "#000" : T.text,
              fontSize: 14, lineHeight: 1.6, fontWeight: m.role === "user" ? 600 : 400,
              animation: "fadeIn 0.3s ease",
            }}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: `linear-gradient(135deg, ${T.purple}, ${T.pink})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="robot" size={14} color="#fff" />
            </div>
            <div style={{ background: T.card2, padding: "10px 16px", borderRadius: "18px 18px 18px 4px" }}>
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: T.textDim, animation: `blink 1s ${i * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{ padding: "12px 16px", background: T.card, borderTop: `1px solid ${T.border}`, display: "flex", gap: 10, alignItems: "center" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask FitAI anything..."
          style={{ flex: 1, padding: "12px 16px", borderRadius: 24, background: T.card2, border: `1px solid ${T.border}`, color: T.text, fontSize: 14, fontFamily: "Space Grotesk" }}
        />
        <button
          onClick={() => send()}
          style={{ width: 42, height: 42, borderRadius: "50%", background: `linear-gradient(135deg, ${T.accent}, ${T.accentDim})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
        >
          <Icon name="send" size={18} color="#000" />
        </button>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("home");
  const [showChat, setShowChat] = useState(false);

  const tabs = [
    { id: "home", icon: "home", label: "Home" },
    { id: "bmi", icon: "bmi", label: "BMI" },
    { id: "reels", icon: "reels", label: "Reels" },
    { id: "upload", icon: "upload", label: "Post" },
    { id: "profile", icon: "profile", label: "Profile" },
  ];

  return (
    <>
      <style>{globalCSS}</style>
      <div style={{ width: "100%", maxWidth: 430, margin: "0 auto", height: "100vh", background: T.bg, fontFamily: "Space Grotesk, sans-serif", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}>

        {!user ? (
          <AuthScreen onLogin={setUser} />
        ) : (
          <>
            {/* Screen Content */}
            <div style={{ flex: 1, overflowY: tab === "reels" ? "hidden" : "auto", position: "relative" }}>
              {tab === "home" && <HomeScreen user={user} />}
              {tab === "bmi" && <BMIScreen />}
              {tab === "reels" && <ReelsScreen />}
              {tab === "upload" && <UploadScreen />}
              {tab === "profile" && <ProfileScreen user={user} />}

              {/* AI Chat Overlay */}
              {showChat && <AIChatbot onClose={() => setShowChat(false)} />}
            </div>

            {/* FAB - AI Bot */}
            {!showChat && (
              <button
                onClick={() => setShowChat(true)}
                className="pulse"
                style={{
                  position: "absolute", bottom: 80, right: 20,
                  width: 52, height: 52, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${T.purple}, ${T.pink})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: `0 4px 20px ${T.purple}66`,
                  zIndex: 50,
                }}
              >
                <Icon name="robot" size={22} color="#fff" />
              </button>
            )}

            {/* Bottom Nav */}
            <div style={{
              display: "flex", background: T.card,
              borderTop: `1px solid ${T.border}`,
              padding: "10px 0 12px",
              position: "relative",
              zIndex: 40,
            }}>
              {tabs.map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, position: "relative" }}
                  >
                    {active && (
                      <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", width: 32, height: 3, borderRadius: 99, background: T.accent }} />
                    )}
                    {t.id === "upload" ? (
                      <div style={{
                        width: 42, height: 42, borderRadius: "50%",
                        background: `linear-gradient(135deg, ${T.accent}, ${T.accentDim})`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        marginTop: -20, boxShadow: `0 4px 16px ${T.accent}66`,
                      }}>
                        <Icon name="plus" size={20} color="#000" />
                      </div>
                    ) : (
                      <Icon name={t.icon} size={22} color={active ? T.accent : T.textDim} />
                    )}
                    <span style={{ color: active ? T.accent : T.textDim, fontSize: t.id === "upload" ? 10 : 10, fontWeight: 700, letterSpacing: 0.5 }}>
                      {t.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </>
  );
}
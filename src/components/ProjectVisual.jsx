/* ProjectVisual.jsx
   Rich UI mockups — one per project, matching each product's purpose.
   All SVG, no external images required.
*/

/* ── EKIP: Enterprise Knowledge Intelligence Platform ─────────────── */
function EkipVisual() {
  return (
    <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="pv-svg">
      {/* App chrome */}
      <rect width="480" height="300" fill="#0f0f0f"/>
      {/* Sidebar */}
      <rect x="0" y="0" width="120" height="300" fill="#161616"/>
      <rect x="0" y="0" width="120" height="36" fill="#1e1e1e"/>
      <text x="12" y="23" fill="#f08a70" fontSize="9" fontFamily="monospace" fontWeight="700" letterSpacing="1">EKIP</text>
      <text x="12" y="58" fill="#555" fontSize="7.5" fontFamily="monospace" letterSpacing="0.5">WORKSPACES</text>
      {[['HR Policy', '#f08a70', 72], ['Engineering', '#888', 90], ['Finance Q4', '#888', 108], ['Product Docs', '#888', 126]].map(([label, color, y]) => (
        <g key={label}>
          <rect x="8" y={y - 11} width="104" height="18" rx="2" fill={color === '#f08a70' ? 'rgba(240,138,112,0.12)' : 'transparent'}/>
          <circle cx="20" cy={y} r="3.5" fill={color}/>
          <text x="30" y={y + 4} fill={color === '#f08a70' ? '#f08a70' : '#777'} fontSize="8" fontFamily="monospace">{label}</text>
        </g>
      ))}
      {/* Main area */}
      <rect x="120" y="0" width="360" height="36" fill="#1a1a1a"/>
      <text x="134" y="14" fill="#444" fontSize="6.5" fontFamily="monospace">KNOWLEDGE SEARCH</text>
      {/* Search bar */}
      <rect x="134" y="18" width="240" height="13" rx="2" fill="#222" stroke="#333" strokeWidth="0.5"/>
      <text x="142" y="28" fill="#555" fontSize="7" fontFamily="monospace">Ask anything about your documents…</text>
      <rect x="382" y="18" width="40" height="13" rx="2" fill="#f08a70"/>
      <text x="395" y="28" fill="#201613" fontSize="7" fontFamily="monospace" fontWeight="700">ASK</text>
      {/* Chat area */}
      <rect x="134" y="44" width="332" height="52" rx="3" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="0.5"/>
      <circle cx="148" cy="58" r="6" fill="#f08a70"/>
      <text x="148" y="61" fill="#201613" fontSize="6" fontFamily="monospace" textAnchor="middle" fontWeight="700">AI</text>
      <text x="162" y="56" fill="#ccc" fontSize="7.5" fontFamily="monospace">Based on 3 documents, the HR leave policy allows</text>
      <text x="162" y="67" fill="#ccc" fontSize="7.5" fontFamily="monospace">up to 18 days of paid leave per calendar year.</text>
      <rect x="162" y="72" width="60" height="12" rx="2" fill="#1e2a1e" stroke="#2d4a2d" strokeWidth="0.5"/>
      <text x="168" y="81" fill="#5a9a5a" fontSize="6.5" fontFamily="monospace">📄 HR-Policy-2026.pdf  p.4</text>
      {/* User message */}
      <rect x="134" y="102" width="332" height="28" rx="3" fill="#1e1e2e" stroke="#2a2a3a" strokeWidth="0.5"/>
      <text x="148" y="118" fill="#888" fontSize="7.5" fontFamily="monospace">What is the overtime compensation rate for engineers?</text>
      {/* Source docs */}
      <text x="134" y="143" fill="#444" fontSize="6.5" fontFamily="monospace" letterSpacing="0.5">CITED SOURCES</text>
      {[
        ['HR-Policy-2026.pdf', 'Human Resources', 150],
        ['Engineering-Handbook.pdf', 'Engineering', 165],
        ['Finance-Guidelines.pdf', 'Finance', 180],
      ].map(([name, dept, y]) => (
        <g key={name}>
          <rect x="134" y={y} width="150" height="11" rx="1.5" fill="#1a1a1a" stroke="#2a2a2a" strokeWidth="0.5"/>
          <rect x="134" y={y} width="2" height="11" fill="#f08a70"/>
          <text x="142" y={y + 7.5} fill="#999" fontSize="6.5" fontFamily="monospace">{name}</text>
          <text x="292" y={y + 7.5} fill="#555" fontSize="6" fontFamily="monospace" textAnchor="end">{dept}</text>
        </g>
      ))}
      {/* Stats row */}
      {[['14', 'Documents indexed'], ['98%', 'Accuracy rate'], ['<2s', 'Response time']].map(([val, label], i) => (
        <g key={label}>
          <rect x={134 + i * 112} y="198" width="104" height="38" rx="2" fill="#181818" stroke="#252525" strokeWidth="0.5"/>
          <text x={134 + i * 112 + 10} y="216" fill="#f08a70" fontSize="13" fontFamily="monospace" fontWeight="700">{val}</text>
          <text x={134 + i * 112 + 10} y="228" fill="#555" fontSize="6.5" fontFamily="monospace">{label}</text>
        </g>
      ))}
      {/* RBAC badge */}
      <rect x="134" y="244" width="332" height="46" rx="2" fill="#141a14" stroke="#1e2e1e" strokeWidth="0.5"/>
      <text x="144" y="258" fill="#5a9a5a" fontSize="6.5" fontFamily="monospace" letterSpacing="0.5">ROLE-BASED ACCESS CONTROL</text>
      {[['Admin', '#f08a70', 10], ['Engineer', '#6a9aea', 85], ['Finance', '#a0a0ea', 160], ['HR', '#ea9a60', 232]].map(([role, color, x]) => (
        <g key={role}>
          <rect x={144 + x} y="264" width="60" height="18" rx="2" fill={`${color}22`} stroke={`${color}44`} strokeWidth="0.5"/>
          <circle cx={150 + x} cy="273" r="3" fill={color}/>
          <text x={158 + x} y="276" fill={color} fontSize="7" fontFamily="monospace">{role}</text>
        </g>
      ))}
    </svg>
  );
}

/* ── LeafyLoop: Kerala Plant E-commerce ───────────────────────────── */
function LeafyLoopVisual() {
  return (
    <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="pv-svg">
      <rect width="480" height="300" fill="#0d110d"/>
      {/* Header */}
      <rect width="480" height="40" fill="#111811"/>
      <text x="20" y="25" fill="#5a9a5a" fontSize="12" fontFamily="monospace" fontWeight="700" letterSpacing="1">🌿 LeafyLoop</text>
      <text x="380" y="25" fill="#888" fontSize="8" fontFamily="monospace">🛒 Cart (3)</text>
      {/* Hero banner */}
      <rect x="12" y="48" width="456" height="70" rx="2" fill="#141e14"/>
      <text x="30" y="72" fill="#5a9a5a" fontSize="8" fontFamily="monospace" letterSpacing="1">FEATURED COLLECTION · KERALA NATIVES</text>
      <text x="30" y="90" fill="#e8f5e8" fontSize="15" fontFamily="Georgia, serif" fontStyle="italic">Rare plants, delivered fresh.</text>
      <text x="30" y="107" fill="#5a9a5a" fontSize="8" fontFamily="monospace">Free shipping across Kerala · Razorpay Secure Checkout</text>
      {/* Product grid */}
      {[
        { x: 12, name: 'Monstera Deliciosa', price: '₹850', tag: 'Bestseller', color: '#3a7a3a' },
        { x: 128, name: 'Fiddle Leaf Fig', price: '₹1,200', tag: 'Indoor', color: '#4a8a4a' },
        { x: 244, name: 'Peace Lily', price: '₹450', tag: 'Air Purifier', color: '#3a6a3a' },
        { x: 360, name: 'Snake Plant', price: '₹620', tag: 'Low Care', color: '#2a5a2a' },
      ].map(({ x, name, price, tag, color }) => (
        <g key={name}>
          <rect x={x} y="126" width="108" height="130" rx="2" fill="#141e14" stroke="#1e2e1e" strokeWidth="0.5"/>
          {/* Plant illustration */}
          <rect x={x} y="126" width="108" height="70" rx="2" fill={color + '33'}/>
          <ellipse cx={x + 54} cy="176" rx="22" ry="14" fill={color + '66'}/>
          <ellipse cx={x + 54} cy="162" rx="14" ry="20" fill={color + '88'}/>
          <ellipse cx={x + 42} cy="168" rx="10" ry="16" fill={color + '99'}/>
          <ellipse cx={x + 66} cy="168" rx="10" ry="16" fill={color + '99'}/>
          <ellipse cx={x + 54} cy="156" rx="8" ry="14" fill={color + 'cc'}/>
          {/* Pot */}
          <rect x={x + 46} y="186" width="16" height="8" rx="1" fill="#5a4a3a"/>
          {/* Info */}
          <rect x={x + 6} y="130" width="40" height="11" rx="8" fill={color}/>
          <text x={x + 10} y="139" fill="#fff" fontSize="6.5" fontFamily="monospace">{tag}</text>
          <text x={x + 6} y="210" fill="#c8e8c8" fontSize="7.5" fontFamily="monospace">{name.split(' ')[0]}</text>
          <text x={x + 6} y="220" fill="#888" fontSize="6.5" fontFamily="monospace">{name.split(' ').slice(1).join(' ')}</text>
          <text x={x + 6} y="233" fill="#5a9a5a" fontSize="10" fontFamily="monospace" fontWeight="700">{price}</text>
          <rect x={x + 6} y="240" width="96" height="12" rx="2" fill="#2a5a2a"/>
          <text x={x + 54} y="249.5" fill="#c8e8c8" fontSize="7" fontFamily="monospace" textAnchor="middle">Add to cart</text>
        </g>
      ))}
      {/* Shipping banner */}
      <rect x="12" y="260" width="456" height="30" rx="2" fill="#141e14" stroke="#1e3e1e" strokeWidth="0.5"/>
      <text x="80" y="279" fill="#5a9a5a" fontSize="8" fontFamily="monospace">📦 Palakkad</text>
      <text x="200" y="279" fill="#5a9a5a" fontSize="8" fontFamily="monospace">📦 Thrissur</text>
      <text x="300" y="279" fill="#5a9a5a" fontSize="8" fontFamily="monospace">📦 Kozhikode</text>
      <text x="20" y="279" fill="#888" fontSize="7" fontFamily="monospace">Ships to:</text>
    </svg>
  );
}

/* ── V.I.P.E.R.: Pipe Inspection Robot ────────────────────────────── */
function ViperVisual() {
  return (
    <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="pv-svg">
      <rect width="480" height="300" fill="#080c10"/>
      {/* Header */}
      <rect width="480" height="34" fill="#0d1218"/>
      <text x="14" y="12" fill="#2a6a9a" fontSize="6.5" fontFamily="monospace" letterSpacing="1">V.I.P.E.R. MONITORING SYSTEM · LIVE</text>
      <circle cx="444" cy="10" r="4" fill="#2a9a2a"/>
      <text x="452" y="13" fill="#2a9a2a" fontSize="6.5" fontFamily="monospace">ONLINE</text>
      {/* Camera feed */}
      <rect x="10" y="38" width="220" height="160" rx="2" fill="#0a0e12" stroke="#1a2a3a" strokeWidth="0.5"/>
      <text x="20" y="52" fill="#2a6a9a" fontSize="6.5" fontFamily="monospace">CRAWLER CAM · FEED 01</text>
      {/* Pipe interior illustration */}
      <ellipse cx="120" cy="118" rx="90" ry="68" fill="#101820" stroke="#1a3050" strokeWidth="1"/>
      <ellipse cx="120" cy="118" rx="70" ry="52" fill="#0a1218" stroke="#152840" strokeWidth="0.5"/>
      {/* Pipe walls */}
      <ellipse cx="120" cy="118" rx="85" ry="64" fill="none" stroke="#1e3a56" strokeWidth="2"/>
      {/* Crack/defect highlight */}
      <path d="M82 95 L88 102 L80 112 L90 118" stroke="#f08a70" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <circle cx="85" cy="104" r="8" fill="rgba(240,138,112,0.15)" stroke="#f08a70" strokeWidth="0.5" strokeDasharray="2,1"/>
      <text x="96" y="102" fill="#f08a70" fontSize="6" fontFamily="monospace">ANOMALY</text>
      {/* Robot body */}
      <rect x="104" y="108" width="32" height="20" rx="3" fill="#1a3a5a" stroke="#2a5a8a" strokeWidth="0.5"/>
      <circle cx="108" cy="118" r="4" fill="#0a1a2a" stroke="#2a4a6a" strokeWidth="0.5"/>
      <circle cx="132" cy="118" r="4" fill="#0a1a2a" stroke="#2a4a6a" strokeWidth="0.5"/>
      <circle cx="120" cy="114" r="3" fill="#4a9aea" opacity="0.8"/>
      <rect x="112" y="122" width="16" height="4" rx="1" fill="#2a5a8a"/>
      {/* Sensor beams */}
      <line x1="120" y1="114" x2="96" y2="88" stroke="#4a9aea" strokeWidth="0.5" opacity="0.4" strokeDasharray="3,2"/>
      <line x1="120" y1="114" x2="144" y2="88" stroke="#4a9aea" strokeWidth="0.5" opacity="0.4" strokeDasharray="3,2"/>
      <line x1="120" y1="114" x2="120" y2="80" stroke="#4a9aea" strokeWidth="0.5" opacity="0.4" strokeDasharray="3,2"/>
      {/* Scan line */}
      <line x1="30" y1="118" x2="210" y2="118" stroke="#2a9a2a" strokeWidth="0.5" opacity="0.3" strokeDasharray="4,3"/>
      <text x="14" y="192" fill="#2a4a6a" fontSize="6" fontFamily="monospace">REC ● 00:14:22</text>
      {/* Sensor panel */}
      <rect x="238" y="38" width="232" height="160" rx="2" fill="#0d1218" stroke="#1a2a3a" strokeWidth="0.5"/>
      <text x="250" y="52" fill="#2a6a9a" fontSize="6.5" fontFamily="monospace">SENSOR TELEMETRY</text>
      {/* Sensor readings */}
      {[
        { label: 'TEMP', val: '28.4°C', bar: 0.56, color: '#ea9a60' },
        { label: 'HUMIDITY', val: '71%', bar: 0.71, color: '#4a9aea' },
        { label: 'GAS (CH₄)', val: '0.02 ppm', bar: 0.08, color: '#2a9a2a' },
        { label: 'PIPE Ø', val: '304 mm', bar: 0.76, color: '#a08aea' },
        { label: 'DEPTH', val: '14.2 m', bar: 0.47, color: '#5a9aea' },
      ].map(({ label, val, bar, color }, i) => (
        <g key={label}>
          <text x="250" y={72 + i * 24} fill="#4a6a8a" fontSize="6" fontFamily="monospace">{label}</text>
          <text x="440" y={72 + i * 24} fill={color} fontSize="7" fontFamily="monospace" textAnchor="end">{val}</text>
          <rect x="250" y={76 + i * 24} width="180" height="4" rx="1" fill="#101820"/>
          <rect x="250" y={76 + i * 24} width={180 * bar} height="4" rx="1" fill={color} opacity="0.8"/>
        </g>
      ))}
      {/* Anomaly log */}
      <text x="250" y="202" fill="#2a6a9a" fontSize="6.5" fontFamily="monospace">DEFECT LOG</text>
      {[
        ['14:08:12', 'Crack · Severity HIGH', '#f08a70'],
        ['13:51:04', 'Corrosion · Severity MED', '#ea9a60'],
        ['13:22:48', 'Blockage · Severity LOW', '#2a9a2a'],
      ].map(([time, msg, color], i) => (
        <g key={time}>
          <rect x="250" y={208 + i * 16} width="4" height="11" rx="1" fill={color}/>
          <text x="260" y={218 + i * 16} fill="#4a6a8a" fontSize="6" fontFamily="monospace">{time}</text>
          <text x="310" y={218 + i * 16} fill={color} fontSize="6.5" fontFamily="monospace">{msg}</text>
        </g>
      ))}
      {/* Bottom controls */}
      <rect x="10" y="202" width="220" height="88" rx="2" fill="#0d1218" stroke="#1a2a3a" strokeWidth="0.5"/>
      <text x="20" y="216" fill="#2a6a9a" fontSize="6.5" fontFamily="monospace">CRAWLER CONTROL</text>
      {[['◀', 30, 240], ['▶', 90, 240], ['▲', 60, 228], ['▼', 60, 254], ['■ STOP', 140, 240]].map(([label, x, y]) => (
        <g key={label}>
          <rect x={x} y={y - 10} width={label.length > 1 ? 50 : 22} height="18" rx="2" fill="#1a2a3a" stroke="#2a4a6a" strokeWidth="0.5"/>
          <text x={x + (label.length > 1 ? 25 : 11)} y={y + 2} fill="#6a9aea" fontSize="8" fontFamily="monospace" textAnchor="middle">{label}</text>
        </g>
      ))}
      <text x="20" y="276" fill="#2a4a6a" fontSize="6" fontFamily="monospace">Speed: 0.3 m/s · Mode: AUTO · Batt: 78%</text>
      {/* Map */}
      <rect x="238" y="202" width="232" height="88" rx="2" fill="#0d1218" stroke="#1a2a3a" strokeWidth="0.5"/>
      <text x="250" y="216" fill="#2a6a9a" fontSize="6.5" fontFamily="monospace">PIPE MAP · SECTION B4</text>
      <path d="M260 260 L340 260 L340 240 L400 240 L400 270 L460 270" stroke="#2a4a6a" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <circle cx="310" cy="260" r="5" fill="#f08a70" opacity="0.8"/>
      <text x="310" y="253" fill="#f08a70" fontSize="5" fontFamily="monospace" textAnchor="middle">!</text>
      <circle cx="350" cy="246" r="4" fill="#2a9aea" opacity="0.9"/>
      <text x="350" y="249" fill="#fff" fontSize="5" fontFamily="monospace" textAnchor="middle">●</text>
      <text x="350" y="238" fill="#4a9aea" fontSize="5.5" fontFamily="monospace" textAnchor="middle">BOT</text>
    </svg>
  );
}

/* ── Wedding Invite: Interactive Digital Invite ────────────────────── */
function WeddingVisual() {
  return (
    <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="pv-svg">
      <defs>
        <linearGradient id="wg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a0f0a"/>
          <stop offset="100%" stopColor="#0f0a14"/>
        </linearGradient>
        <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#c8a060"/>
          <stop offset="50%" stopColor="#e8c880"/>
          <stop offset="100%" stopColor="#c8a060"/>
        </linearGradient>
      </defs>
      <rect width="480" height="300" fill="url(#wg)"/>
      {/* Decorative border */}
      <rect x="8" y="8" width="464" height="284" fill="none" stroke="url(#gold)" strokeWidth="0.5" opacity="0.4"/>
      <rect x="14" y="14" width="452" height="272" fill="none" stroke="url(#gold)" strokeWidth="0.3" opacity="0.25"/>
      {/* Corner ornaments */}
      {[[18,18],[462,18],[18,282],[462,282]].map(([cx,cy],i) => (
        <g key={i} transform={`rotate(${i*90}, ${cx}, ${cy})`}>
          <path d={`M${cx} ${cy} l12 0 M${cx} ${cy} l0 12`} stroke="url(#gold)" strokeWidth="1" opacity="0.6"/>
        </g>
      ))}
      {/* Floral motif top */}
      <text x="240" y="40" fill="#c8a060" fontSize="22" textAnchor="middle" opacity="0.6">✿</text>
      <text x="200" y="38" fill="#c8a060" fontSize="12" textAnchor="middle" opacity="0.35">✦</text>
      <text x="280" y="38" fill="#c8a060" fontSize="12" textAnchor="middle" opacity="0.35">✦</text>
      {/* Top label */}
      <text x="240" y="58" fill="#c8a060" fontSize="7" fontFamily="monospace" textAnchor="middle" letterSpacing="4" opacity="0.8">— THE WEDDING OF —</text>
      {/* Names */}
      <text x="240" y="88" fill="url(#gold)" fontSize="22" fontFamily="Georgia, serif" textAnchor="middle" fontStyle="italic">Rahul &amp; Priya</text>
      <line x1="100" y1="96" x2="380" y2="96" stroke="url(#gold)" strokeWidth="0.5" opacity="0.4"/>
      {/* Date & venue */}
      <text x="240" y="116" fill="#e8d8b0" fontSize="10" fontFamily="Georgia, serif" textAnchor="middle">Saturday, February 14th, 2026</text>
      <text x="240" y="130" fill="#a08060" fontSize="7.5" fontFamily="monospace" textAnchor="middle" letterSpacing="1">AT SUNRISE GARDENS · THRISSUR, KERALA</text>
      {/* Timeline */}
      <text x="240" y="152" fill="#c8a060" fontSize="6.5" fontFamily="monospace" textAnchor="middle" letterSpacing="2" opacity="0.8">— TIMELINE —</text>
      <line x1="80" y1="162" x2="400" y2="162" stroke="#c8a060" strokeWidth="0.3" opacity="0.4"/>
      {[['09:00', 'Muhurtham Ceremony', 100],['11:30', 'Reception & Feast', 200],['14:00', 'Reception (Evening)', 300],].map(([time, event, x]) => (
        <g key={event}>
          <circle cx={x} cy="162" r="4" fill="#1a0f0a" stroke="#c8a060" strokeWidth="0.8"/>
          <text x={x} y="175" fill="#c8a060" fontSize="6.5" fontFamily="monospace" textAnchor="middle">{time}</text>
          <text x={x} y="185" fill="#e8d8b0" fontSize="6.5" fontFamily="Georgia,serif" textAnchor="middle">{event.split(' ')[0]}</text>
          <text x={x} y="194" fill="#a08060" fontSize="6" fontFamily="Georgia,serif" textAnchor="middle">{event.split(' ').slice(1).join(' ')}</text>
        </g>
      ))}
      {/* RSVP section */}
      <rect x="80" y="208" width="320" height="66" rx="2" fill="rgba(200,160,96,0.06)" stroke="rgba(200,160,96,0.2)" strokeWidth="0.5"/>
      <text x="240" y="224" fill="#c8a060" fontSize="7" fontFamily="monospace" textAnchor="middle" letterSpacing="2">RSVP</text>
      <rect x="100" y="230" width="130" height="20" rx="2" fill="rgba(200,160,96,0.08)" stroke="rgba(200,160,96,0.2)" strokeWidth="0.5"/>
      <text x="165" y="244" fill="#a08060" fontSize="7.5" fontFamily="monospace" textAnchor="middle">Your Name</text>
      <rect x="244" y="230" width="90" height="20" rx="2" fill="rgba(200,160,96,0.08)" stroke="rgba(200,160,96,0.2)" strokeWidth="0.5"/>
      <text x="289" y="244" fill="#a08060" fontSize="7.5" fontFamily="monospace" textAnchor="middle">Attending?</text>
      <rect x="346" y="230" width="44" height="20" rx="2" fill="rgba(200,160,96,0.4)" stroke="rgba(200,160,96,0.6)" strokeWidth="0.5"/>
      <text x="368" y="244" fill="#c8a060" fontSize="7" fontFamily="monospace" textAnchor="middle" fontWeight="700">Send</text>
      <text x="240" y="265" fill="#686048" fontSize="6.5" fontFamily="monospace" textAnchor="middle">12 of 48 guests have confirmed · 4 pending</text>
      {/* Bottom ornament */}
      <text x="240" y="285" fill="#c8a060" fontSize="14" textAnchor="middle" opacity="0.4">✿</text>
    </svg>
  );
}

/* ── ToothSavvy: Dental Clinic Management ─────────────────────────── */
function ToothSavvyVisual() {
  return (
    <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="pv-svg">
      <rect width="480" height="300" fill="#f0f8ff"/>
      {/* Sidebar */}
      <rect x="0" y="0" width="110" height="300" fill="#1a4a7a"/>
      <rect x="0" y="0" width="110" height="44" fill="#0f3060"/>
      <text x="14" y="20" fill="#fff" fontSize="9" fontFamily="monospace" fontWeight="700">🦷 Tooth</text>
      <text x="14" y="32" fill="#6ab0ea" fontSize="9" fontFamily="monospace" fontWeight="700">Savvy</text>
      {[['📋 Dashboard', 60, true],['👥 Patients', 82, false],['📅 Appointments', 104, false],['💊 Treatments', 126, false],['📊 Reports', 148, false],].map(([label, y, active]) => (
        <g key={label}>
          {active && <rect x="0" y={y-12} width="110" height="22" fill="rgba(255,255,255,0.12)"/>}
          {active && <rect x="0" y={y-12} width="3" height="22" fill="#4aaaea"/>}
          <text x="14" y={y+1} fill={active ? '#fff' : '#8ab8da'} fontSize="7.5" fontFamily="monospace">{label}</text>
        </g>
      ))}
      {/* Main header */}
      <rect x="110" y="0" width="370" height="40" fill="#fff" />
      <rect x="110" y="40" width="370" height="1" fill="#ddeeff"/>
      <text x="124" y="17" fill="#1a4a7a" fontSize="10" fontFamily="sans-serif" fontWeight="700">Dashboard</text>
      <text x="124" y="30" fill="#8aaccC" fontSize="7" fontFamily="monospace">Monday, 28 November 2026</text>
      {/* Stat cards */}
      {[
        { label: "Today's Appointments", val: '12', icon: '📅', color: '#1a6aca', bg: '#e8f0ff', x: 124 },
        { label: 'Total Patients', val: '248', icon: '👥', color: '#1a7a4a', bg: '#e8f8f0', x: 234 },
        { label: 'Pending Treatments', val: '7', icon: '💊', color: '#7a3a1a', bg: '#fff0e8', x: 344 },
      ].map(({ label, val, icon, color, bg, x }) => (
        <g key={label}>
          <rect x={x} y="50" width="98" height="52" rx="3" fill={bg} stroke="#dde8f0" strokeWidth="0.5"/>
          <text x={x + 10} y="69" fill={color} fontSize="13" fontFamily="monospace">{icon}</text>
          <text x={x + 10} y="85" fill={color} fontSize="16" fontFamily="monospace" fontWeight="700">{val}</text>
          <text x={x + 10} y="96" fill={color} fontSize="6" fontFamily="monospace" opacity="0.8">{label}</text>
        </g>
      ))}
      {/* Appointment list */}
      <text x="124" y="118" fill="#1a4a7a" fontSize="8" fontFamily="monospace" fontWeight="700">TODAY'S SCHEDULE</text>
      <rect x="124" y="122" width="224" height="162" rx="2" fill="#fff" stroke="#dde8f0" strokeWidth="0.5"/>
      {[
        { time: '09:00', name: 'Arun Kumar', type: 'Root Canal', status: 'Completed', sc: '#1a7a4a', sb: '#e8f8f0' },
        { time: '10:30', name: 'Meera Nair', type: 'Cleaning', status: 'In Progress', sc: '#1a4a7a', sb: '#e8f0ff' },
        { time: '11:00', name: 'Rahul Pillai', type: 'Braces Check', status: 'Waiting', sc: '#7a6a1a', sb: '#fff8e8' },
        { time: '14:00', name: 'Parvathi M', type: 'Extraction', status: 'Scheduled', sc: '#6a6a6a', sb: '#f0f0f0' },
        { time: '15:30', name: 'Suresh D', type: 'X-Ray + Consult', status: 'Scheduled', sc: '#6a6a6a', sb: '#f0f0f0' },
      ].map(({ time, name, type, status, sc, sb }, i) => (
        <g key={name}>
          <rect x="124" y={130 + i * 30} width="224" height="29" fill={i % 2 === 0 ? '#fafcff' : '#fff'}/>
          <line x1="124" y1={130 + i * 30} x2="348" y2={130 + i * 30} stroke="#eef4fa" strokeWidth="0.5"/>
          <text x="134" y={148 + i * 30} fill="#6a8aaa" fontSize="6.5" fontFamily="monospace">{time}</text>
          <text x="168" y={144 + i * 30} fill="#1a3a5a" fontSize="7.5" fontFamily="sans-serif" fontWeight="600">{name}</text>
          <text x="168" y={155 + i * 30} fill="#8aaacc" fontSize="6.5" fontFamily="monospace">{type}</text>
          <rect x="284" y={138 + i * 30} width="56" height="12" rx="6" fill={sb}/>
          <text x="312" y={148 + i * 30} fill={sc} fontSize="6" fontFamily="monospace" textAnchor="middle">{status}</text>
        </g>
      ))}
      {/* Tooth chart panel */}
      <rect x="356" y="122" width="124" height="162" rx="2" fill="#fff" stroke="#dde8f0" strokeWidth="0.5"/>
      <text x="366" y="136" fill="#1a4a7a" fontSize="7" fontFamily="monospace">DENTAL CHART</text>
      <text x="366" y="148" fill="#aaccee" fontSize="6" fontFamily="monospace">Patient: Meera Nair</text>
      {/* Simple tooth grid */}
      {Array.from({ length: 16 }).map((_, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        const x = 366 + col * 13;
        const y = 155 + row * 18;
        const hasIssue = [2, 7, 11].includes(i);
        const treated = [0, 1, 4].includes(i);
        return (
          <g key={i}>
            <rect x={x} y={y} width="11" height="14" rx="2" fill={hasIssue ? '#fee8e8' : treated ? '#e8f8f0' : '#f0f4f8'} stroke={hasIssue ? '#ea9a9a' : treated ? '#5a9a6a' : '#ccdde8'} strokeWidth="0.5"/>
            <text x={x + 5.5} y={y + 10} fill={hasIssue ? '#ca4a4a' : treated ? '#2a7a4a' : '#8aaacc'} fontSize="6" fontFamily="monospace" textAnchor="middle">{i + 1}</text>
          </g>
        );
      })}
      <text x="366" y="204" fill="#aaccee" fontSize="6" fontFamily="monospace">🔴 Cavity  🟢 Treated</text>
      {/* Quick actions */}
      <text x="366" y="222" fill="#1a4a7a" fontSize="7" fontFamily="monospace">QUICK ACTIONS</text>
      {[['+ New Appt', '#1a6aca'],['Add Patient', '#1a7a4a']].map(([label, color], i) => (
        <g key={label}>
          <rect x="366" y={226 + i * 20} width="104" height="15" rx="2" fill={color}/>
          <text x="418" y={237 + i * 20} fill="#fff" fontSize="7" fontFamily="monospace" textAnchor="middle">{label}</text>
        </g>
      ))}
    </svg>
  );
}

/* ── Dispatcher ─────────────────────────────────────────────────────── */
const VISUALS = {
  ekip: EkipVisual,
  leafyloop: LeafyLoopVisual,
  viper: ViperVisual,
  'wedding-invite': WeddingVisual,
  toothsavvy: ToothSavvyVisual,
};

const MOCK_URLS = {
  ekip: 'ekip.internal / enterprise-search',
  leafyloop: 'leafyloop.store / kerala',
  viper: 'viper.local / crawler-telemetry',
  'wedding-invite': 'rahul-priya.wedding / rsvp',
  toothsavvy: 'toothsavvy.clinic / appointments',
};

export default function ProjectVisual({ project }) {
  const Visual = VISUALS[project.id];
  const mockUrl = MOCK_URLS[project.id] || `${project.id}.app`;

  return (
    <div className="project-window" aria-hidden="true">
      <div className="project-window-bar">
        <div className="project-window-dots">
          <span className="window-dot window-dot--close" />
          <span className="window-dot window-dot--min" />
          <span className="window-dot window-dot--expand" />
        </div>
        <div className="project-window-url">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span>{mockUrl}</span>
        </div>
        <div className="project-window-meta">
          <span className="window-badge">LIVE PREVIEW</span>
        </div>
      </div>

      <div className="project-window-canvas">
        {Visual ? (
          <Visual />
        ) : (
          <div className="project-window-fallback">
            <svg viewBox="0 0 48 48" fill="none">
              <rect x="5" y="7" width="38" height="34" rx="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 15h38M13 33l8-8 6 6 5-5 5 7" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <strong>{project.title}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

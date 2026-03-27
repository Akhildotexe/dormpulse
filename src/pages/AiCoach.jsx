import { useState, useRef, useEffect } from 'react';
import { Send, Zap } from 'lucide-react';
import { halls, ME, getRoomTotal, getHallAvg, RATE_PER_KWH, CO2_PER_KWH, WEEKLY_BUDGET } from '../data/mockData';

const hall = halls.find(h => h.id === ME.hallId);
const room = hall.rooms.find(r => r.id === ME.roomId);
const student = room.students[ME.studentIndex];
const kwh = getRoomTotal(room).toFixed(1);
const hallAvg = getHallAvg(hall).toFixed(1);
const monthlyCost = (kwh * 4 * RATE_PER_KWH).toFixed(2);
const co2 = (kwh * CO2_PER_KWH).toFixed(1);

const SYSTEM = `You are DormPulse AI, a friendly energy sustainability coach for college students at UNC Charlotte.

Student profile:
- Name: ${student.name}
- Hall: ${hall.name}, Room ${room.number}
- Roommate: ${room.students[1 - ME.studentIndex].name}
- This week's usage: ${kwh} kWh (budget: ${WEEKLY_BUDGET} kWh)
- Estimated monthly cost if they paid their own bill: $${monthlyCost}
- Carbon footprint: ${co2} lbs CO2 this week
- Reward points: ${ME.points} (500 needed for $10 college credit)
- Current streak: ${ME.streak} days under budget
- Hall average: ${hallAvg} kWh/room/week
- Appliance breakdown: Mini fridge (${room.appliances.fridge} kWh), PC/Monitor (${room.appliances.pc} kWh), Lights (${room.appliances.lights} kWh), Chargers (${room.appliances.chargers} kWh), TV (${room.appliances.tv} kWh), Fan (${room.appliances.fan} kWh)
- Peak usage hours: ${room.peakHours.map(h => h < 12 ? h+'am' : h===12?'12pm':(h-12)+'pm').join(', ')}

Rules:
- Be friendly, direct, and specific — use the student's actual numbers
- Keep responses to 2–4 sentences max
- Mention reward points when relevant
- Teach electricity concepts simply when asked
- Never be preachy — focus on practical savings and rewards`;

const SUGGESTIONS = [
  'Which appliance should I cut first?',
  'How do I earn points faster?',
  'What would my real apartment bill look like?',
];

export default function AiCoach() {
  const [msgs, setMsgs] = useState([{
    role: 'assistant',
    content: `Hi ${student.name.split(' ')[0]}! How may I help you today?`
  }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottom = useRef(null);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput(''); setLoading(true);
    setMsgs(prev => [...prev, { role: 'user', content: msg }]);
    try {
      const history = msgs.map(m => ({ role: m.role, content: m.content }));
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_ANTHROPIC_API_KEY || '',
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-5',
          max_tokens: 1000,
          system: SYSTEM,
          messages: [...history, { role: 'user', content: msg }]
        })
      });
      const data = await res.json();
      setMsgs(prev => [...prev, { role: 'assistant', content: data.content?.[0]?.text || 'Error — try again.' }]);
    } catch { setMsgs(prev => [...prev, { role: 'assistant', content: 'Connection error — please try again.' }]); }
    finally { setLoading(false); }
  };

  return (
    <div className="fade" style={{ height: 'calc(100vh - 7rem)', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.25rem' }}>
        <div style={{ width: 42, height: 42, background: 'var(--blue-light)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Zap size={20} color="var(--blue)" />
        </div>
        <div>
          <h1 className="page-title">AI Energy Coach</h1>
          <p className="page-sub">Powered by Claude · Knows your exact usage data</p>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-3)', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '5px 10px' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} className="blink" />
          Claude connected
        </div>
      </div>

      {/* Chat window */}
      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, padding: '1.25rem 1.25rem 1rem' }}>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16, paddingRight: 4, marginBottom: '1rem' }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: m.role === 'user' ? 'flex-end' : 'flex-start', gap: 4 }}>
              {m.role === 'assistant' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 24, height: 24, background: 'var(--blue-light)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Zap size={12} color="var(--blue)" />
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600, letterSpacing: '.03em' }}>DormPulse AI</span>
                </div>
              )}
              {m.role === 'user' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>{student.name.split(' ')[0]}</span>
                  <div style={{ width: 24, height: 24, borderRadius: 7, background: hall.bg, color: hall.textColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
                    {student.avatar}
                  </div>
                </div>
              )}
              <div style={{
                maxWidth: '70%',
                padding: '11px 15px',
                fontSize: 13,
                lineHeight: 1.65,
                borderRadius: m.role === 'user' ? '14px 14px 4px 14px' : '4px 14px 14px 14px',
                background: m.role === 'user' ? 'var(--green)' : 'var(--bg)',
                color: m.role === 'user' ? 'white' : 'var(--text)',
                border: m.role === 'user' ? 'none' : '1px solid var(--border)',
              }}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 24, height: 24, background: 'var(--blue-light)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={12} color="var(--blue)" />
                </div>
                <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 600 }}>DormPulse AI</span>
              </div>
              <div style={{ padding: '11px 16px', background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '4px 14px 14px 14px', fontSize: 13, color: 'var(--text-3)' }} className="blink">
                Thinking...
              </div>
            </div>
          )}
          <div ref={bottom} />
        </div>

        {/* Suggested prompts above input */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '10px' }}>
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              onClick={() => send(s)}
              disabled={loading}
              style={{
                fontSize: 11, padding: '5px 11px', borderRadius: 99,
                background: 'var(--bg)', border: '1px solid var(--border)',
                color: 'var(--text-2)', cursor: 'pointer', fontFamily: 'Sora, sans-serif',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => e.target.style.borderColor = 'var(--green)'}
              onMouseLeave={e => e.target.style.borderColor = 'var(--border)'}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input row */}
        <div style={{ display: 'flex', gap: 8, borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
          <input
            className="chat-input"
            style={{ flex: 1, borderRadius: 99 }}
            placeholder="Ask about your usage, bill, carbon, or tips..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            disabled={loading}
          />
          <button
            className="btn btn-green"
            style={{ borderRadius: 99, paddingLeft: 18, paddingRight: 18 }}
            onClick={() => send()}
            disabled={loading || !input.trim()}
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

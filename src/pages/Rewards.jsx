import { useState } from 'react';
import { CheckCircle, Lock, Zap, TrendingUp } from 'lucide-react';
import { ME, rewardItems, badges, pointsHistory, earnGuide } from '../data/mockData';

const NEXT_TIER = 500;
const pct = Math.min(100, Math.round((ME.points / NEXT_TIER) * 100));

const historyColor = { daily: '#2D6A4F', streak: '#1D4E89', badge: '#7B2D8B', challenge: '#9A3412', redeem: '#DC2626' };
const historyBg    = { daily: '#D8F3DC', streak: '#D6E4F0', badge: '#F3D9FA', challenge: '#FFEDD5', redeem: '#FEE2E2' };

export default function Rewards() {
  const [points, setPoints] = useState(ME.points);
  const [redeemed, setRedeemed] = useState([]);
  const [flash, setFlash] = useState(null);

  const redeem = (item) => {
    if (points < item.pts || redeemed.includes(item.id)) return;
    setPoints(p => p - item.pts);
    setRedeemed(r => [...r, item.id]);
    setFlash(item.id);
    setTimeout(() => setFlash(null), 1800);
  };

  const toNext = NEXT_TIER - points;
  const earnedBadges = badges.filter(b => b.earned);
  const lockedBadges = badges.filter(b => !b.earned);

  return (
    <div className="fade">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 className="page-title">Rewards</h1>
          <p className="page-sub">Earn points by saving energy — redeem for real campus perks</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '10px 16px' }}>
          <Zap size={16} color="#2D6A4F" fill="#2D6A4F" />
          <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: -1, color: 'var(--green)' }}>{points.toLocaleString()}</span>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>pts</span>
        </div>
      </div>

      {/* Progress to next reward */}
      <div className="card fade fade-1" style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
              {toNext > 0 ? `${toNext} pts until Free Coffee` : 'You can redeem Free Coffee now!'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>
              {points} / {NEXT_TIER} pts to next reward tier
            </div>
          </div>
          <span style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 18, color: 'var(--green)' }}>{pct}%</span>
        </div>
        <div className="prog-wrap" style={{ height: 10 }}>
          <div className="prog-fill" style={{ width: `${pct}%`, background: 'var(--green)' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, gap: 8 }}>
          {[
            { label: 'Free Coffee', pts: 200 },
            { label: '$5 Dining', pts: 400 },
            { label: 'Library Pass', pts: 350 },
            { label: 'Store Credit', pts: 600 },
          ].map(t => (
            <div key={t.pts} style={{ flex: 1, textAlign: 'center', padding: '7px 4px', borderRadius: 8, background: points >= t.pts ? 'var(--green-light)' : 'var(--bg)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: points >= t.pts ? 'var(--green)' : 'var(--text-3)' }}>{t.label}</div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{t.pts} pts</div>
            </div>
          ))}
        </div>
      </div>

      <div className="two-col fade fade-2" style={{ marginBottom: '1.25rem' }}>
        {/* Rewards Store */}
        <div className="card">
          <div className="card-title">Rewards store</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {rewardItems.map(item => {
              const canAfford = points >= item.pts;
              const isDone = redeemed.includes(item.id);
              const isFlashing = flash === item.id;
              return (
                <div
                  key={item.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
                    borderRadius: 10, border: `1px solid ${isDone ? 'var(--green)' : 'var(--border)'}`,
                    background: isFlashing ? 'var(--green-light)' : isDone ? 'var(--green-light)' : 'var(--bg)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{item.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{item.sub}</div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 700, color: canAfford ? 'var(--green)' : 'var(--text-3)', marginBottom: 4 }}>
                      {item.pts} pts
                    </div>
                    <button
                      onClick={() => redeem(item)}
                      disabled={!canAfford || isDone}
                      className={`btn ${canAfford && !isDone ? 'btn-green' : 'btn-ghost'}`}
                      style={{ fontSize: 11, padding: '4px 12px' }}
                    >
                      {isDone ? '✓ Redeemed' : canAfford ? 'Redeem' : 'Need ' + (item.pts - points) + ' more'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column */}
        <div className="col-stack">
          {/* Badges earned */}
          <div className="card">
            <div className="card-title">Badges earned — {earnedBadges.length}/{badges.length}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
              {earnedBadges.map(b => (
                <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 9, background: 'var(--green-light)', border: '1px solid var(--border)' }}>
                  <CheckCircle size={16} color="var(--green)" style={{ flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--green)' }}>{b.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{b.desc}</div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 700, color: 'var(--green)' }}>+{b.pts} pts</div>
                    <div style={{ fontSize: 10, color: 'var(--text-3)' }}>{b.date}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="card-title" style={{ marginBottom: 8 }}>Locked badges</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {lockedBadges.map(b => (
                <div key={b.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 9, background: 'var(--bg)', border: '1px solid var(--border)', opacity: 0.7 }}>
                  <Lock size={14} color="var(--text-3)" style={{ flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-2)' }}>{b.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{b.desc}</div>
                  </div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 700, color: 'var(--text-3)', flexShrink: 0 }}>+{b.pts} pts</div>
                </div>
              ))}
            </div>
          </div>

          {/* How to earn */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: '.875rem' }}>
              <TrendingUp size={13} color="var(--text-3)" />
              <span className="card-title" style={{ margin: 0 }}>How to earn points</span>
            </div>
            {earnGuide.map((g, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '8px 0', borderBottom: i < earnGuide.length - 1 ? '1px solid var(--border)' : 'none', gap: 12 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{g.action}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{g.detail}</div>
                </div>
                <span className="badge badge-green" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>{g.pts}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Points history */}
      <div className="card fade fade-3">
        <div className="card-title">Points history</div>
        <table className="dp-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Activity</th>
              <th>Type</th>
              <th style={{ textAlign: 'right' }}>Points</th>
            </tr>
          </thead>
          <tbody>
            {pointsHistory.map((h, i) => (
              <tr key={i}>
                <td style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text-3)' }}>{h.date}</td>
                <td>{h.desc}</td>
                <td>
                  <span className="badge" style={{ background: historyBg[h.type], color: historyColor[h.type] }}>
                    {h.type}
                  </span>
                </td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--mono)', fontWeight: 700, color: h.pts > 0 ? 'var(--green)' : '#DC2626' }}>
                  {h.pts > 0 ? `+${h.pts}` : h.pts}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

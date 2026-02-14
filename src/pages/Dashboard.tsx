import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { breathingTechniques } from '../data/techniques';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area,
  LineChart, Line, Legend,
} from 'recharts';
import { Activity, Clock, Flame, Trophy, TrendingUp, Calendar, Smile } from 'lucide-react';

const MOOD_LABELS = ['', 'Very stressed', 'Stressed', 'Neutral', 'Calm', 'Very calm'];

export default function Dashboard() {
  const { sessions } = useApp();

  const stats = useMemo(() => {
    if (sessions.length === 0) return null;

    const totalMinutes = Math.round(sessions.reduce((a, s) => a + s.duration, 0) / 60);

    const dates = [...new Set(sessions.map((s) => s.date))].sort().reverse();
    let currentStreak = 0;
    for (let i = 0; i < dates.length; i++) {
      const expected = new Date();
      expected.setDate(expected.getDate() - i);
      if (dates[i] === expected.toISOString().split('T')[0]) {
        currentStreak++;
      } else {
        if (i === 0) break;
        break;
      }
    }

    let longestStreak = 1;
    let streak = 1;
    for (let i = 1; i < dates.length; i++) {
      const diff = (new Date(dates[i - 1]).getTime() - new Date(dates[i]).getTime()) / 86400000;
      if (diff === 1) { streak++; } else { longestStreak = Math.max(longestStreak, streak); streak = 1; }
    }
    longestStreak = Math.max(longestStreak, streak, currentStreak);

    const avgMoodBefore = sessions.filter((s) => s.moodBefore).reduce((a, s) => a + (s.moodBefore ?? 0), 0) / (sessions.filter((s) => s.moodBefore).length || 1);
    const avgMoodAfter = sessions.filter((s) => s.moodAfter).reduce((a, s) => a + (s.moodAfter ?? 0), 0) / (sessions.filter((s) => s.moodAfter).length || 1);

    return {
      totalSessions: sessions.length,
      totalMinutes,
      currentStreak,
      longestStreak,
      avgSessionLength: Math.round(totalMinutes / sessions.length),
      avgMoodBefore: Math.round(avgMoodBefore * 10) / 10,
      avgMoodAfter: Math.round(avgMoodAfter * 10) / 10,
    };
  }, [sessions]);

  const weeklyData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const data = days.map((day) => ({ day, minutes: 0, sessions: 0 }));
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);
    sessions.forEach((s) => {
      const d = new Date(s.completedAt);
      if (d >= weekStart) {
        data[d.getDay()].minutes += Math.round(s.duration / 60);
        data[d.getDay()].sessions++;
      }
    });
    return data;
  }, [sessions]);

  const moodTrend = useMemo(() => {
    const withMood = sessions.filter((s) => s.moodBefore && s.moodAfter);
    return withMood.slice(-14).map((s) => ({
      date: new Date(s.completedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      before: s.moodBefore,
      after: s.moodAfter,
    }));
  }, [sessions]);

  const techniqueDistribution = useMemo(() => {
    const countMap: Record<string, number> = {};
    sessions.forEach((s) => { countMap[s.techniqueId] = (countMap[s.techniqueId] || 0) + 1; });
    return Object.entries(countMap).map(([id, value]) => {
      const tech = breathingTechniques.find((t) => t.id === id);
      return { name: tech?.name ?? id, value, color: tech?.color ?? '#888' };
    });
  }, [sessions]);

  const last30Days = useMemo(() => {
    const data: { date: string; minutes: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const mins = sessions.filter((s) => s.date === dateStr).reduce((a, s) => a + s.duration, 0) / 60;
      data.push({ date: `${d.getMonth() + 1}/${d.getDate()}`, minutes: Math.round(mins * 10) / 10 });
    }
    return data;
  }, [sessions]);

  const recentSessions = useMemo(() => [...sessions].reverse().slice(0, 8), [sessions]);

  if (!stats) {
    return (
      <div className="dashboard-page">
        <h1>Dashboard</h1>
        <div className="empty-state">
          <Activity size={56} strokeWidth={1} />
          <h2>No sessions yet</h2>
          <p>Complete your first breathing practice to see your progress here.</p>
        </div>
      </div>
    );
  }

  const tooltipStyle = {
    contentStyle: { background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)', fontSize: '0.85rem' },
  };

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>

      {/* Stats */}
      <div className="stats-grid">
        {[
          { icon: <Activity size={22} />, value: stats.totalSessions, label: 'Sessions', color: '#7BA0CC' },
          { icon: <Clock size={22} />, value: `${stats.totalMinutes}`, label: 'Minutes', color: '#6ABFA3' },
          { icon: <Flame size={22} />, value: stats.currentStreak, label: 'Day Streak', color: '#C4956A' },
          { icon: <Trophy size={22} />, value: stats.longestStreak, label: 'Best Streak', color: '#9B8EC4' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-card-icon" style={{ color: s.color, background: `${s.color}15` }}>{s.icon}</div>
            <div className="stat-card-info">
              <span className="stat-card-value">{s.value}</span>
              <span className="stat-card-label">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Mood improvement banner */}
      {stats.avgMoodAfter > stats.avgMoodBefore && (
        <div className="mood-banner">
          <Smile size={18} />
          <span>
            Your average mood improves from {MOOD_LABELS[Math.round(stats.avgMoodBefore)]} to {MOOD_LABELS[Math.round(stats.avgMoodAfter)]} after practice.
          </span>
        </div>
      )}

      {/* Charts */}
      <div className="charts-grid">
        <div className="chart-card">
          <h3><TrendingUp size={16} /> This Week</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip {...tooltipStyle} />
              <Bar dataKey="minutes" fill="#7BA0CC" radius={[4, 4, 0, 0]} name="Minutes" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3><Activity size={16} /> Techniques Used</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={techniqueDistribution} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {techniqueDistribution.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip {...tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {moodTrend.length > 2 && (
          <div className="chart-card full-width">
            <h3><Smile size={16} /> Mood Before & After Sessions</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={moodTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} />
                <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} stroke="var(--text-muted)" fontSize={12} />
                <Tooltip {...tooltipStyle} />
                <Legend />
                <Line type="monotone" dataKey="before" stroke="#C4956A" strokeWidth={2} name="Before" dot={{ r: 3 }} />
                <Line type="monotone" dataKey="after" stroke="#6ABFA3" strokeWidth={2} name="After" dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="chart-card full-width">
          <h3><Calendar size={16} /> Last 30 Days</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={last30Days}>
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7BA0CC" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#7BA0CC" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={11} interval={4} />
              <YAxis stroke="var(--text-muted)" fontSize={12} />
              <Tooltip {...tooltipStyle} />
              <Area type="monotone" dataKey="minutes" stroke="#7BA0CC" fill="url(#areaFill)" name="Minutes" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent sessions */}
      <div className="recent-sessions">
        <h3>Recent Sessions</h3>
        <div className="sessions-list">
          {recentSessions.map((s) => {
            const tech = breathingTechniques.find((t) => t.id === s.techniqueId);
            return (
              <div key={s.id} className="session-item">
                <div className="session-icon" style={{ color: tech?.color, background: `${tech?.color ?? '#888'}15` }}>
                  {tech?.icon ?? '🫁'}
                </div>
                <div className="session-info">
                  <span className="session-name">{s.techniqueName}</span>
                  <span className="session-date">
                    {new Date(s.completedAt).toLocaleDateString()} · {s.cycles} cycles
                    {s.moodBefore && s.moodAfter && ` · Mood ${s.moodBefore}→${s.moodAfter}`}
                  </span>
                </div>
                <div className="session-duration">{Math.round(s.duration / 60)} min</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

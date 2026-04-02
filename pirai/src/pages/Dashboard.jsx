import { Ship, TrendingUp, Package, Clock, CheckCircle, AlertCircle, BarChart2 } from 'lucide-react';
import './Dashboard.css';

const myListings = [
  { route: 'Mumbai → Rotterdam', departure: 'Apr 12, 2026', teu: 14, bids: 3, topBid: 1920, status: 'bidding' },
  { route: 'JNPT → Antwerp', departure: 'Apr 18, 2026', teu: 22, bids: 1, topBid: 1640, status: 'open' },
  { route: 'Mumbai → Hamburg', departure: 'Mar 28, 2026', teu: 10, bids: 5, topBid: 1800, status: 'closed' },
];

const myBids = [
  { route: 'Chennai → Hamburg', carrier: 'MSC', departure: 'Apr 15, 2026', bidAmt: 1750, teu: 2, status: 'winning' },
  { route: 'Mundra → Singapore', carrier: 'Evergreen', departure: 'Apr 20, 2026', bidAmt: 900, teu: 1, status: 'outbid' },
  { route: 'Kochi → Felixstowe', carrier: 'Hapag-Lloyd', departure: 'Apr 25, 2026', bidAmt: 1800, teu: 3, status: 'confirmed' },
];

const activity = [
  { icon: <TrendingUp size={14}/>, text: 'New bid of $1,920/TEU on Mumbai → Rotterdam', time: '2h ago', color: 'cyan' },
  { icon: <CheckCircle size={14}/>, text: 'Booking confirmed: Kochi → Felixstowe (3 TEU)', time: '5h ago', color: 'green' },
  { icon: <AlertCircle size={14}/>, text: 'You\'ve been outbid on Mundra → Singapore', time: '1d ago', color: 'gold' },
  { icon: <Ship size={14}/>, text: 'Listing published: JNPT → Antwerp (22 TEU)', time: '2d ago', color: 'muted' },
];

const statusColor = { open: 'badge-green', bidding: 'badge-gold', closed: 'badge-red', winning: 'badge-green', outbid: 'badge-red', confirmed: 'badge-cyan' };
const statusLabel = { open: 'Open', bidding: 'Bidding', closed: 'Closed', winning: 'Winning', outbid: 'Outbid', confirmed: 'Confirmed' };

export default function Dashboard() {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <div className="section-tag">Your Account</div>
          <h1>Dashboard</h1>
          <p>Manage your listings, track bids, and monitor performance.</p>
        </div>
      </div>

      <div className="container dash-container">
        {/* KPI cards */}
        <div className="kpi-grid">
          <div className="card kpi-card">
            <div className="kpi-icon" style={{ color: 'var(--cyan)' }}><Ship size={20}/></div>
            <div className="kpi-val">46 TEU</div>
            <div className="kpi-label">Total Space Listed</div>
            <div className="kpi-trend up">↑ 14% this month</div>
          </div>
          <div className="card kpi-card">
            <div className="kpi-icon" style={{ color: 'var(--gold)' }}><BarChart2 size={20}/></div>
            <div className="kpi-val">$83,200</div>
            <div className="kpi-label">Revenue (Settled)</div>
            <div className="kpi-trend up">↑ 8% vs last month</div>
          </div>
          <div className="card kpi-card">
            <div className="kpi-icon" style={{ color: 'var(--success)' }}><CheckCircle size={20}/></div>
            <div className="kpi-val">94%</div>
            <div className="kpi-label">Space Utilization</div>
            <div className="kpi-trend up">↑ 6pts vs avg</div>
          </div>
          <div className="card kpi-card">
            <div className="kpi-icon" style={{ color: 'var(--danger)' }}><Clock size={20}/></div>
            <div className="kpi-val">4.2h</div>
            <div className="kpi-label">Avg Time to First Bid</div>
            <div className="kpi-trend up">↓ 30min faster</div>
          </div>
        </div>

        <div className="dash-grid">
          {/* My Listings */}
          <div className="dash-section">
            <div className="dash-section-header">
              <h3>My Listings</h3>
              <a href="/list" className="btn-outline" style={{ padding: '7px 16px', fontSize: 13 }}>+ New Listing</a>
            </div>
            <div className="dash-table">
              <div className="dash-table-header">
                <span>Route</span>
                <span>TEU</span>
                <span>Top Bid</span>
                <span>Status</span>
              </div>
              {myListings.map((l, i) => (
                <div key={i} className="dash-table-row">
                  <div>
                    <div className="dash-route">{l.route}</div>
                    <div className="dash-sub">{l.departure} · {l.bids} bid{l.bids !== 1 ? 's' : ''}</div>
                  </div>
                  <div className="dash-teu">{l.teu}</div>
                  <div className="dash-price">${l.topBid.toLocaleString()}</div>
                  <span className={`badge ${statusColor[l.status]}`}>{statusLabel[l.status]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* My Bids */}
          <div className="dash-section">
            <div className="dash-section-header">
              <h3>My Bids</h3>
              <a href="/marketplace" className="btn-outline" style={{ padding: '7px 16px', fontSize: 13 }}>Browse Marketplace</a>
            </div>
            <div className="dash-table">
              <div className="dash-table-header">
                <span>Route</span>
                <span>TEU</span>
                <span>My Bid</span>
                <span>Status</span>
              </div>
              {myBids.map((b, i) => (
                <div key={i} className="dash-table-row">
                  <div>
                    <div className="dash-route">{b.route}</div>
                    <div className="dash-sub">{b.carrier} · {b.departure}</div>
                  </div>
                  <div className="dash-teu">{b.teu}</div>
                  <div className="dash-price">${b.bidAmt.toLocaleString()}</div>
                  <span className={`badge ${statusColor[b.status]}`}>{statusLabel[b.status]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="dash-section activity-section">
            <div className="dash-section-header"><h3>Activity Feed</h3></div>
            <div className="activity-list">
              {activity.map((a, i) => (
                <div key={i} className="activity-item">
                  <div className={`activity-icon activity-${a.color}`}>{a.icon}</div>
                  <div className="activity-body">
                    <div className="activity-text">{a.text}</div>
                    <div className="activity-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

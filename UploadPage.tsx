@import "tailwindcss";

:root {
  --navy: #0d1f3c;
  --navy2: #1a3460;
  --teal: #00b4d8;
  --teal-l: #90e0ef;
  --green: #06d6a0;
  --amber: #ffb703;
  --orange: #fb8500;
  --red: #ef233c;
  --red-l: #ff6b81;
  --bg: #f0f4f8;
  --card: #fff;
  --text: #1a2e4a;
  --muted: #6b7a99;
  --border: #e2e8f0;
  --sw: 220px;
}

body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  margin: 0;
  padding: 0;
}

/* ── SIDEBAR ── */
#sb {
  width: var(--sw);
  background: var(--navy);
  color: #fff;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  z-index: 100;
}

.sb-logo {
  padding: 22px 20px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, .08);
}

.sb-brand {
  font-size: 10px;
  color: var(--teal-l);
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.sb-title {
  font-size: 24px;
  font-weight: 900;
  color: #fff;
}

.sb-sub {
  font-size: 9.5px;
  color: rgba(255, 255, 255, .4);
  margin-top: 3px;
  line-height: 1.4;
}

nav {
  padding: 14px 0;
  flex: 1;
}

nav a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 20px;
  color: rgba(255, 255, 255, .6);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  border-left: 3px solid transparent;
  transition: all .15s;
  cursor: pointer;
}

nav a:hover {
  color: #fff;
  background: rgba(255, 255, 255, .05);
}

nav a.active {
  color: #fff;
  background: rgba(0, 180, 216, .15);
  border-left-color: var(--teal);
}

nav a .ni {
  font-size: 15px;
  width: 18px;
  text-align: center;
}

nav a .nb {
  margin-left: auto;
  font-size: 10px;
  font-weight: 700;
  background: var(--red);
  color: #fff;
  padding: 1px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
  display: none;
}

nav a .nb.show {
  display: block;
}

.sb-status {
  margin: 0 14px 18px;
  background: rgba(6, 214, 160, .1);
  border: 1px solid rgba(6, 214, 160, .2);
  border-radius: 8px;
  padding: 10px 12px;
}

.sb-status .sl {
  font-size: 9px;
  color: var(--green);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 700;
}

.sb-status .sv {
  font-size: 13px;
  color: #fff;
  font-weight: 700;
  margin-top: 2px;
}

.file-status-box {
  margin: 0 14px 10px;
  background: rgba(255, 255, 255, .05);
  border-radius: 8px;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, .1);
}

.file-status-box .fs-title {
  font-size: 9px;
  color: var(--teal-l);
  text-transform: uppercase;
  font-weight: 700;
  margin-bottom: 4px;
}

.file-status-box .fs-name {
  font-size: 11px;
  color: #fff;
  font-weight: 600;
  word-break: break-all;
}

.file-status-box .fs-meta {
  font-size: 10px;
  color: rgba(255, 255, 255, .4);
  margin-top: 2px;
}

/* ── MAIN ── */
#main {
  margin-left: var(--sw);
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

#topbar {
  background: var(--navy2);
  color: #fff;
  padding: 0 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 58px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  z-index: 90;
  box-shadow: 0 2px 12px rgba(0, 0, 0, .2);
}

.tb-title {
  font-size: 15px;
  font-weight: 700;
}

.tb-title span {
  color: var(--teal);
}

.tb-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.tb-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--green);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    box-shadow: 0 0 0 3px rgba(6, 214, 160, .2);
  }
  50% {
    box-shadow: 0 0 0 6px rgba(6, 214, 160, .04);
  }
}

.tb-label {
  font-size: 11px;
  color: var(--teal-l);
}

.tb-clock {
  font-size: 11px;
  color: rgba(255, 255, 255, .35);
}

.tb-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--teal);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
  color: #fff;
}

#content {
  padding: 26px;
  flex: 1;
}

/* ── PAGES ── */
.page {
  display: none;
}

.page.active {
  display: block;
}

/* ── UPLOAD PAGE ── */
.upload-hero {
  text-align: center;
  padding: 30px 0 20px;
}

.upload-hero h1 {
  font-size: 28px;
  font-weight: 900;
  color: var(--navy);
  margin-bottom: 8px;
}

.upload-hero p {
  color: var(--muted);
  font-size: 13.5px;
  max-width: 540px;
  margin: 0 auto;
}

.upload-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin: 24px 0;
}

.dropzone {
  border: 2.5px dashed var(--border);
  border-radius: 16px;
  padding: 40px 20px;
  text-align: center;
  background: var(--card);
  cursor: pointer;
  transition: all .2s;
  position: relative;
  box-shadow: 0 1px 4px rgba(0, 0, 0, .05);
}

.dropzone:hover, .dropzone.drag {
  border-color: var(--teal);
  background: rgba(0, 180, 216, .03);
}

.dropzone.loaded {
  border-color: var(--green);
  background: rgba(6, 214, 160, .02);
}

.dropzone .dz-icon {
  font-size: 40px;
  margin-bottom: 12px;
  opacity: .6;
}

.dropzone h3 {
  font-size: 15px;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 4px;
}

.dropzone p {
  font-size: 11.5px;
  color: var(--muted);
  line-height: 1.4;
}

.dropzone .dz-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 14px;
  padding: 8px 18px;
  background: var(--navy2);
  color: #fff;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: all .15s;
}

.dropzone .dz-btn:hover {
  background: var(--teal);
}

.file-badge-overlay {
  display: none;
  position: absolute;
  top: 12px;
  right: 12px;
  background: var(--green);
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 10px;
}

.dropzone.loaded .file-badge-overlay {
  display: block;
}

.recent-section h3 {
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: .5px;
  margin-bottom: 14px;
}

.format-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.fmt-card {
  background: var(--card);
  border-radius: 10px;
  padding: 14px 16px;
  border: 1px solid var(--border);
  box-shadow: 0 1px 3px rgba(0, 0, 0, .04);
}

.fmt-icon {
  font-size: 20px;
  margin-bottom: 6px;
}

.fmt-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--navy);
  margin-bottom: 3px;
}

.fmt-desc {
  font-size: 10.5px;
  color: var(--muted);
  line-height: 1.4;
}

/* ── SHEET MAPPER ── */
.mapper-card {
  background: var(--card);
  border-radius: 14px;
  padding: 26px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, .06);
  border: 1px solid var(--border);
  margin-bottom: 18px;
}

.mapper-card h2 {
  font-size: 16px;
  font-weight: 800;
  color: var(--navy);
  margin-bottom: 4px;
}

.mapper-card .sub {
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 20px;
}

.col-map-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 18px;
}

.col-map-item label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .5px;
  color: var(--muted);
  display: block;
  margin-bottom: 5px;
}

.col-map-item select {
  width: 100%;
  padding: 8px 10px;
  border: 1.5px solid var(--border);
  border-radius: 7px;
  font-size: 12.5px;
  color: var(--text);
  background: #f8fafc;
  outline: none;
}

.col-preview {
  background: #f8fafc;
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 16px;
  overflow-x: auto;
  max-height: 180px;
}

.col-preview table {
  width: 100%;
  border-collapse: collapse;
  font-size: 11px;
}

.col-preview th {
  padding: 5px 8px;
  text-align: left;
  border-bottom: 1.5px solid var(--border);
  color: var(--muted);
  font-weight: 700;
}

.col-preview td {
  padding: 5px 8px;
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  border: none;
  transition: all .15s;
}

.btn-primary {
  background: linear-gradient(135deg, var(--navy2), var(--teal));
  color: #fff;
}

.btn-primary:hover {
  opacity: .9;
}

.btn-outline {
  background: var(--card);
  border: 1.5px solid var(--border);
  color: var(--muted);
}

/* ── PIPELINE ── */
.pipeline-layout {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 18px;
}

.pipeline-col {
  background: var(--card);
  border-radius: 14px;
  padding: 22px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, .06);
  border: 1px solid var(--border);
}

.pipeline-col h3 {
  font-size: 13px;
  font-weight: 800;
  color: var(--navy);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.p-step {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px dashed var(--border);
  position: relative;
}

.p-step:last-child {
  border-bottom: none;
}

.p-line {
  position: absolute;
  left: 17px;
  top: 40px;
  bottom: -12px;
  width: 2px;
  background: var(--border);
}

.p-step:last-child .p-line {
  display: none;
}

.p-circ {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  flex-shrink: 0;
  background: #f8fafc;
  z-index: 1;
  position: relative;
}

.p-step.running .p-circ {
  border-color: var(--teal);
  background: rgba(0, 180, 216, .08);
  animation: ring 1.2s infinite;
}

.p-step.done .p-circ {
  border-color: var(--green);
  background: rgba(6, 214, 160, .1);
}

@keyframes ring {
  0% {
    box-shadow: 0 0 0 0 rgba(0, 180, 216, .4);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(0, 180, 216, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(0, 180, 216, 0);
  }
}

.p-info {
  flex: 1;
}

.p-name {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--navy);
}

.p-desc {
  font-size: 10.5px;
  color: var(--muted);
  margin-top: 2px;
  line-height: 1.4;
}

.p-result {
  font-size: 11px;
  margin-top: 6px;
  padding: 5px 9px;
  border-radius: 6px;
  display: none;
  line-height: 1.4;
}

.p-step.done .p-result {
  display: block;
  background: rgba(6, 214, 160, .07);
  color: #059669;
}

.p-stat {
  font-size: 9.5px;
  font-weight: 700;
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 12px;
  margin-top: 8px;
}

.p-step.pending .p-stat {
  background: var(--border);
  color: var(--muted);
}

.p-step.running .p-stat {
  background: rgba(0, 180, 216, .12);
  color: var(--teal);
}

.p-step.done .p-stat {
  background: rgba(6, 214, 160, .12);
  color: #059669;
}

.live-log {
  background: #0d1f3c;
  border-radius: 10px;
  padding: 14px;
  font-family: 'Courier New', monospace;
  font-size: 11px;
  color: #90e0ef;
  height: 320px;
  overflow-y: auto;
  line-height: 1.7;
  white-space: pre-wrap;
}

.log-ok {
  color: #06d6a0;
}

.log-warn {
  color: #ffb703;
}

.log-err {
  color: #ef233c;
}

.log-info {
  color: #90e0ef;
}

.log-dim {
  color: rgba(144, 224, 239, .4);
}

.prog-bar {
  height: 5px;
  background: var(--border);
  border-radius: 3px;
  overflow: hidden;
  margin: 12px 0;
}

.prog-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--teal), var(--green));
  border-radius: 3px;
  transition: width .4s ease;
  width: 0%;
}

/* ── DASHBOARD / REPORT ── */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.kpi {
  background: var(--card);
  border-radius: 12px;
  padding: 15px 17px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, .05);
  border: 1px solid var(--border);
  position: relative;
  overflow: hidden;
}

.kpi::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--a, var(--teal));
  border-radius: 12px 12px 0 0;
}

.kpi-l {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .5px;
  color: var(--muted);
  margin-bottom: 4px;
}

.kpi-v {
  font-size: 23px;
  font-weight: 900;
  color: var(--navy);
  line-height: 1;
}

.kpi-s {
  font-size: 11px;
  color: var(--muted);
  margin-top: 4px;
}

.dec-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.dec-card {
  border-radius: 12px;
  padding: 16px 18px;
  text-align: center;
}

.dec-n {
  font-size: 28px;
  font-weight: 900;
}

.dec-l {
  font-size: 11px;
  font-weight: 700;
  margin-top: 2px;
}

.dec-a {
  font-size: 11px;
  margin-top: 4px;
  opacity: .7;
}

.charts-row {
  display: grid;
  grid-template-columns: 1fr 1.8fr;
  gap: 14px;
  margin-bottom: 20px;
}

.chart-card {
  background: var(--card);
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, .05);
  border: 1px solid var(--border);
}

.chart-card h3 {
  font-size: 10.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .5px;
  color: var(--muted);
  margin-bottom: 14px;
}

.sec {
  background: var(--card);
  border-radius: 12px;
  padding: 20px 22px;
  margin-bottom: 18px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, .05);
  border: 1px solid var(--border);
}

.sec-title {
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: .5px;
  color: var(--muted);
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.badge {
  background: rgba(0, 180, 216, .1);
  color: var(--teal);
  font-size: 9px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: .4px;
  color: var(--muted);
  padding: 7px 10px;
  text-align: left;
  border-bottom: 2px solid var(--border);
  white-space: nowrap;
  position: sticky;
  top: 0;
  background-color: var(--card);
  z-index: 10;
}

td {
  padding: 8px 10px;
  border-bottom: 1px solid #f0f4f8;
  vertical-align: middle;
  font-size: 12px;
}

tr:hover td {
  background: rgba(0, 180, 216, .02);
}

.risk-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 20px;
  font-size: 9.5px;
  font-weight: 700;
}

.score-ring {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 11px;
  font-weight: 900;
  flex-shrink: 0;
}

.inc-card {
  background: var(--card);
  border-radius: 12px;
  padding: 18px 20px;
  margin-bottom: 12px;
  border-left: 4px solid;
  box-shadow: 0 1px 4px rgba(0, 0, 0, .05);
}

.search-bar {
  width: 100%;
  padding: 9px 14px;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  font-size: 13px;
  outline: none;
  margin-bottom: 14px;
}

.filter-row {
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 5px 12px;
  border-radius: 20px;
  border: 1.5px solid var(--border);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  background: #f8fafc;
  color: var(--muted);
}

.filter-btn.on {
  border-color: var(--teal);
  background: rgba(0, 180, 216, .08);
  color: var(--teal);
}

.tbl-wrap {
  overflow-x: auto;
  max-height: 480px;
  overflow-y: auto;
}

.bar-mini {
  height: 5px;
  border-radius: 3px;
  background: var(--border);
  overflow: hidden;
  margin-top: 3px;
  width: 60px;
  display: inline-block;
  margin-right: 6px;
}

.bar-fill {
  height: 100%;
  border-radius: 3px;
}

.tag {
  font-size: 9px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 10px;
  margin: 1px;
  display: inline-block;
}

.verdict-bar {
  background: linear-gradient(135deg, var(--navy2), #1a4080);
  border-radius: 12px;
  padding: 20px 24px;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.empty {
  text-align: center;
  padding: 60px 20px;
  color: var(--muted);
}

.empty .e-icon {
  font-size: 48px;
  margin-bottom: 12px;
  opacity: .3;
}

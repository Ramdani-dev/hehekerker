// ===== BOOT SEQUENCE =====
const bootMessages = [
  "[SHADOW_NET] Initializing secure kernel...",
  "[SHADOW_NET] Loading encryption modules... AES-256-GCM ✓",
  "[SHADOW_NET] Establishing TOR circuit... 7 hops active ✓",
  "[SHADOW_NET] VPN chain: Bucharest → Reykjavik → Singapore → São Paulo ✓",
  "[SHADOW_NET] Spoofing MAC address... 3A:F2:91:C7:00:BD ✓",
  "[SHADOW_NET] Injecting stealth drivers... ✓",
  "[SHADOW_NET] Connecting to darknet relay nodes... ✓",
  "[SHADOW_NET] Bypassing BUTO_IJO firewall... layer 1/3 ✓",
  "[SHADOW_NET] Bypassing BUTO_IJO firewall... layer 2/3 ✓",
  "[SHADOW_NET] Bypassing BUTO_IJO firewall... layer 3/3 ✓",
  "[SHADOW_NET] Root access obtained on target server ✓",
  "[SHADOW_NET] Downloading evidence packages... 383.5 MB ✓",
  "[SHADOW_NET] Compiling digital weapons payload... ✓",
  "[SHADOW_NET] All systems operational. Welcome back, Hermit.",
  "",
  "  ██████╗ ██╗ ██████╗ ██╗████████╗ █████╗ ██╗",
  "  ██╔══██╗██║██╔════╝ ██║╚══██╔══╝██╔══██╗██║",
  "  ██║  ██║██║██║  ███╗██║   ██║   ███████║██║",
  "  ██║  ██║██║██║   ██║██║   ██║   ██╔══██║██║",
  "  ██████╔╝██║╚██████╔╝██║   ██║   ██║  ██║███████╗",
  "  ╚═════╝ ╚═╝ ╚═════╝ ╚═╝   ╚═╝   ╚═╝  ╚═╝╚══════╝",
  "  ██╗  ██╗███████╗██████╗ ███╗   ███╗██╗████████╗",
  "  ██║  ██║██╔════╝██╔══██╗████╗ ████║██║╚══██╔══╝",
  "  ███████║█████╗  ██████╔╝██╔████╔██║██║   ██║   ",
  "  ██╔══██║██╔══╝  ██╔══██╗██║╚██╔╝██║██║   ██║   ",
  "  ██║  ██║███████╗██║  ██║██║ ╚═╝ ██║██║   ██║   ",
  "  ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝   ╚═╝   ",
];

let bootIndex = 0;
const bootLinesEl = document.getElementById('boot-lines');
const bootProgressBar = document.getElementById('boot-progress-bar');
const bootStatusEl = document.getElementById('boot-status');
const bootScreen = document.getElementById('boot-screen');
const mainInterface = document.getElementById('main-interface');

function runBoot() {
  if (bootIndex < bootMessages.length) {
    bootLinesEl.textContent += bootMessages[bootIndex] + '\n';
    bootLinesEl.scrollTop = bootLinesEl.scrollHeight;
    const pct = ((bootIndex + 1) / bootMessages.length) * 100;
    bootProgressBar.style.width = pct + '%';
    bootStatusEl.textContent = bootMessages[bootIndex].substring(0, 60) || 'LOADING...';
    bootIndex++;
    setTimeout(runBoot, 80 + Math.random() * 120);
  } else {
    bootStatusEl.textContent = 'SYSTEM READY — ENTERING SHADOW_NET...';
    setTimeout(() => {
      bootScreen.classList.add('fade-out');
      setTimeout(() => {
        bootScreen.classList.add('hidden');
        mainInterface.classList.remove('hidden');
        initDashboard();
      }, 800);
    }, 600);
  }
}

setTimeout(runBoot, 500);

// ===== DASHBOARD INIT =====
function initDashboard() {
  initClock();
  initTerminal();
  initNetworkCanvas();
  startLiveCounters();
  startGlitchEffect();
  autoTypeTerminal();
  initMobileTabs();
}

// ===== CLOCK =====
function initClock() {
  const clockEl = document.getElementById('live-clock');
  setInterval(() => {
    const now = new Date();
    clockEl.textContent = now.toTimeString().split(' ')[0];
  }, 1000);
}

// ===== TERMINAL =====
const termOutput = document.getElementById('terminal-output');
const termInput = document.getElementById('terminal-input');

function addLine(text, cls = '') {
  const div = document.createElement('div');
  div.className = 'line ' + cls;
  div.textContent = text;
  termOutput.appendChild(div);
  const tb = document.getElementById('terminal-body');
  tb.scrollTop = tb.scrollHeight;
}

function initTerminal() {
  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = termInput.value.trim().toLowerCase();
      termInput.value = '';
      addLine('hermit@shadow:~$ ' + cmd, 'system');
      processCommand(cmd);
    }
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.weapon-card') && !e.target.closest('.deploy-modal') && !e.target.closest('button')) {
      termInput.focus();
    }
  });
}

function processCommand(cmd) {
  const commands = {
    help: () => {
      addLine('╔══════════════════════════════════════════╗', 'success');
      addLine('║  SHADOW_NET COMMAND REFERENCE            ║', 'success');
      addLine('╠══════════════════════════════════════════╣', 'success');
      addLine('║  scan       - Scan target network        ║', 'success');
      addLine('║  status     - Show mission status         ║', 'success');
      addLine('║  weapons    - List digital weapons        ║', 'success');
      addLine('║  deploy <n> - Deploy weapon 1-4           ║', 'success');
      addLine('║  expose     - Upload all evidence         ║', 'success');
      addLine('║  trace      - Trace syndicate members     ║', 'success');
      addLine('║  decrypt    - Decrypt stolen files        ║', 'success');
      addLine('║  clear      - Clear terminal              ║', 'success');
      addLine('║  about      - About Digital Hermit        ║', 'success');
      addLine('╚══════════════════════════════════════════╝', 'success');
    },
    scan: () => {
      addLine('[SCAN] Initiating deep scan on BUTO_IJO infrastructure...', 'warning');
      typeSequence([
        { t: '[SCAN] Port 22 (SSH) — OPEN — vulnerable', c: 'error', d: 300 },
        { t: '[SCAN] Port 80 (HTTP) — OPEN — unpatched Apache 2.4.29', c: 'error', d: 300 },
        { t: '[SCAN] Port 443 (HTTPS) — OPEN — expired SSL certificate', c: 'error', d: 300 },
        { t: '[SCAN] Port 3306 (MySQL) — OPEN — default credentials', c: 'error', d: 300 },
        { t: '[SCAN] Port 8080 (Admin Panel) — OPEN — no auth required', c: 'error', d: 300 },
        { t: '[SCAN] 47 nodes found. 39 compromised. 8 hardened.', c: 'warning', d: 400 },
        { t: '[SCAN] Scan complete. Target is FULLY VULNERABLE.', c: 'success', d: 500 },
      ]);
    },
    status: () => {
      addLine('═══════════════════════════════════════', 'info');
      addLine('  MISSION: EXPOSE BUTO IJO SYNDICATE', 'info');
      addLine('  STATUS:  IN PROGRESS', 'warning');
      addLine('  TARGET:  THE GREEN GIANT (Buto Ijo)', 'error');
      addLine('  WEAPONS: ' + weaponsDeployed + '/4 DEPLOYED', 'success');
      addLine('  VICTIM:  MBOK SRINI (Identity Theft)', 'warning');
      addLine('  CLIENT:  MAS TIMUN', 'success');
      addLine('═══════════════════════════════════════', 'info');
    },
    weapons: () => {
      const names = ['SOURCE DRAIN', 'MONEY TRAIL', 'FAKE LICENSE', 'ICE BREAKER'];
      names.forEach((n, i) => {
        const deployed = document.getElementById('weapon-' + (i + 1)).classList.contains('deployed');
        addLine(`  [${i + 1}] ${n} — ${deployed ? '✓ DEPLOYED' : '○ READY'}`, deployed ? 'success' : 'warning');
      });
    },
    clear: () => { termOutput.innerHTML = ''; },
    about: () => {
      addLine('', '');
      addLine('  THE DIGITAL HERMIT', 'success');
      addLine('  White-hat vigilante operating from the shadows.', 'info');
      addLine('  Mission: Expose cybercriminals who prey on the innocent.', 'info');
      addLine('  "In the digital jungle, the truth is the deadliest weapon."', 'warning');
      addLine('', '');
    },
    trace: () => {
      addLine('[TRACE] Initiating geolocation trace...', 'warning');
      typeSequence([
        { t: '[TRACE] GREEN GIANT — IP: 103.28.xx.xx — Jakarta Selatan', c: 'error', d: 400 },
        { t: '[TRACE] SI KANCIL — IP: 182.1.xx.xx — Tangerang', c: 'error', d: 400 },
        { t: '[TRACE] CORRUPT LAWYER — IP: 36.91.xx.xx — Surabaya', c: 'error', d: 400 },
        { t: '[TRACE] Shell Server — IP: 194.5.xx.xx — Moldova', c: 'error', d: 300 },
        { t: '[TRACE] Backup Server — IP: 45.76.xx.xx — Singapore', c: 'error', d: 300 },
        { t: '[TRACE] All targets pinpointed. Coordinates sent to MAS TIMUN.', c: 'success', d: 500 },
      ]);
    },
    decrypt: () => {
      addLine('[DECRYPT] Decrypting stolen victim data files...', 'warning');
      typeSequence([
        { t: '[DECRYPT] Breaking AES-128 layer... ██████████ 100%', c: 'info', d: 600 },
        { t: '[DECRYPT] Extracting contact lists... 89,421 entries recovered', c: 'warning', d: 400 },
        { t: '[DECRYPT] Recovering financial records... Rp 127.3B in fraud', c: 'error', d: 400 },
        { t: '[DECRYPT] All files decrypted. Evidence secured.', c: 'success', d: 500 },
      ]);
    },
    expose: () => {
      addLine('[EXPOSE] ⚠ INITIATING FULL EXPOSURE PROTOCOL...', 'error');
      typeSequence([
        { t: '[EXPOSE] Uploading to National Police Cyber Crime Unit...', c: 'warning', d: 500 },
        { t: '[EXPOSE] Uploading to OJK (Financial Services Authority)...', c: 'warning', d: 500 },
        { t: '[EXPOSE] Uploading to Tax Fraud Division...', c: 'warning', d: 500 },
        { t: '[EXPOSE] Uploading to public repository...', c: 'warning', d: 500 },
        { t: '[EXPOSE] ████████████████████████████ COMPLETE', c: 'success', d: 400 },
        { t: '', c: '', d: 200 },
        { t: '══════════════════════════════════════════════', c: 'success', d: 300 },
        { t: '  BUTO IJO SYNDICATE IS NOW FULLY EXPOSED.', c: 'success', d: 300 },
        { t: '  ALL EVIDENCE SUBMITTED TO AUTHORITIES.', c: 'success', d: 300 },
        { t: '  JUSTICE FOR MBOK SRINI AND 2,847 VICTIMS.', c: 'success', d: 300 },
        { t: '══════════════════════════════════════════════', c: 'success', d: 300 },
      ]);
    },
  };

  // Handle deploy <n>
  if (cmd.startsWith('deploy ')) {
    const n = parseInt(cmd.split(' ')[1]);
    if (n >= 1 && n <= 4) { deployWeapon(n); return; }
    else { addLine('[ERROR] Invalid weapon number. Use deploy 1-4.', 'error'); return; }
  }

  if (commands[cmd]) { commands[cmd](); }
  else { addLine(`[ERROR] Unknown command: "${cmd}". Type "help" for available commands.`, 'error'); }
}

function typeSequence(lines, idx = 0) {
  if (idx >= lines.length) return;
  setTimeout(() => {
    addLine(lines[idx].t, lines[idx].c);
    typeSequence(lines, idx + 1);
  }, lines[idx].d);
}

// ===== AUTO-TYPE ON LOAD =====
function autoTypeTerminal() {
  const introLines = [
    { t: '[SYSTEM] Shadow_Net v4.7.2 initialized.', c: 'system', d: 300 },
    { t: '[SYSTEM] Secure encrypted channel established.', c: 'system', d: 400 },
    { t: '[SYSTEM] Target profile loaded: BUTO IJO SYNDICATE', c: 'warning', d: 500 },
    { t: '[SYSTEM] 4 digital weapons armed and ready for deployment.', c: 'success', d: 400 },
    { t: '[SYSTEM] Awaiting orders from MAS TIMUN...', c: 'info', d: 500 },
    { t: '', c: '', d: 200 },
    { t: 'Type "help" to view available commands.', c: 'system', d: 300 },
  ];
  typeSequence(introLines);
}

// ===== WEAPONS DEPLOYMENT =====
let weaponsDeployed = 0;

const weaponData = {
  1: { name: 'SOURCE DRAIN', desc: 'Server source code showing illegal victim data harvesting. This exposes how BUTO IJO illegally hacks and steals personal data from loan app victims.', size: '247.3 MB', target: 'BUTO_IJO Central Server' },
  2: { name: 'MONEY TRAIL', desc: 'Complete money laundering ledger with offshore bank routing numbers. Traces every rupiah of the Rp 127.3B fraud through 14 shell companies.', size: '89.1 MB', target: 'Financial Records Database' },
  3: { name: 'FAKE LICENSE', desc: 'Proof that all OJK regulator licenses are forged. The syndicate has zero legitimate financial authority.', size: '34.7 MB', target: 'Document Verification System' },
  4: { name: 'ICE BREAKER', desc: 'Tracking payload that will instantly freeze all syndicate server operations, lock their accounts, and preserve evidence.', size: '12.4 MB', target: 'All Syndicate Infrastructure' },
};

function deployWeapon(n) {
  const card = document.getElementById('weapon-' + n);
  if (card.classList.contains('deployed')) {
    addLine(`[DEPLOY] WEAPON_0${n} already deployed.`, 'warning');
    return;
  }
  const w = weaponData[n];
  const modal = document.getElementById('deploy-modal');
  const body = document.getElementById('deploy-body');
  body.innerHTML = `
    <p>Deploying <span class="deploy-target">WEAPON_0${n}: ${w.name}</span></p>
    <p style="margin-top:8px">${w.desc}</p>
    <p style="margin-top:8px;color:var(--text-dim)">Size: ${w.size} | Target: ${w.target}</p>
    <div class="deploy-warning">⚠ This action is IRREVERSIBLE. The evidence will be transmitted to law enforcement and public repositories immediately.</div>
  `;
  modal.classList.remove('hidden');
  const confirmBtn = document.getElementById('btn-confirm-deploy');
  confirmBtn.onclick = () => {
    modal.classList.add('hidden');
    executeDeployment(n);
  };
}

function closeModal() {
  document.getElementById('deploy-modal').classList.add('hidden');
}

function executeDeployment(n) {
  const card = document.getElementById('weapon-' + n);
  const w = weaponData[n];
  card.classList.add('deployed');
  card.querySelector('.weapon-status span').textContent = 'DEPLOYED';
  weaponsDeployed++;
  triggerGlitch();

  addLine(`[DEPLOY] ═══════════════════════════════════════`, 'success');
  addLine(`[DEPLOY] WEAPON_0${n}: ${w.name} — DEPLOYING...`, 'warning');
  typeSequence([
    { t: `[DEPLOY] Encrypting payload... ✓`, c: 'system', d: 300 },
    { t: `[DEPLOY] Routing through TOR... ✓`, c: 'system', d: 300 },
    { t: `[DEPLOY] Injecting into ${w.target}... ✓`, c: 'system', d: 400 },
    { t: `[DEPLOY] ████████████████████████████ 100%`, c: 'success', d: 500 },
    { t: `[DEPLOY] WEAPON_0${n}: ${w.name} — SUCCESSFULLY DEPLOYED ✓`, c: 'success', d: 400 },
    { t: `[DEPLOY] ═══════════════════════════════════════`, c: 'success', d: 200 },
  ]);

  if (weaponsDeployed === 4) {
    setTimeout(() => {
      addLine('', '');
      addLine('═══════════════════════════════════════════════════', 'success');
      addLine('  ALL 4 DIGITAL WEAPONS DEPLOYED SUCCESSFULLY.', 'success');
      addLine('  BUTO IJO SYNDICATE OPERATIONS: FROZEN.', 'error');
      addLine('  EVIDENCE TRANSMITTED TO ALL AUTHORITIES.', 'success');
      addLine('  MISSION STATUS: COMPLETE.', 'success');
      addLine('═══════════════════════════════════════════════════', 'success');
      document.getElementById('mission-status').textContent = 'MISSION: COMPLETE ✓';
      document.getElementById('mission-status').style.color = 'var(--green)';
    }, 3000);
  }
}

// ===== NETWORK CANVAS =====
let nodes = [];
let connections = [];

function initNetworkCanvas() {
  const canvas = document.getElementById('network-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height - 60;
  }
  resize();
  window.addEventListener('resize', resize);

  // Create nodes
  for (let i = 0; i < 47; i++) {
    nodes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: 3 + Math.random() * 3,
      compromised: Math.random() > 0.3,
      pulse: Math.random() * Math.PI * 2,
    });
  }

  // Create connections
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (Math.random() < 0.06) {
        connections.push([i, j]);
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    connections.forEach(([a, b]) => {
      const na = nodes[a], nb = nodes[b];
      const dist = Math.hypot(na.x - nb.x, na.y - nb.y);
      if (dist < 200) {
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.strokeStyle = (na.compromised && nb.compromised)
          ? `rgba(0,255,65,${0.15 - dist / 2000})`
          : `rgba(255,255,255,${0.05 - dist / 5000})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    });

    // Draw nodes
    nodes.forEach(n => {
      n.pulse += 0.03;
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
      if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

      const glow = 0.5 + Math.sin(n.pulse) * 0.3;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.compromised
        ? `rgba(0,255,65,${glow})`
        : `rgba(255,23,68,${glow * 0.6})`;
      ctx.fill();

      if (n.compromised) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 4, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0,255,65,${glow * 0.2})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });

    requestAnimationFrame(draw);
  }
  draw();
}

// ===== LIVE COUNTERS =====
function startLiveCounters() {
  const nodesEl = document.getElementById('nodes-compromised');
  const dataEl = document.getElementById('data-exfil');
  const encFill = document.getElementById('encryption-fill');
  const encPct = document.getElementById('encryption-pct');
  const pktOut = document.getElementById('packets-sent');
  const pktIn = document.getElementById('packets-recv');
  const cpuEl = document.getElementById('cpu-val');

  let nodesVal = 0, dataVal = 0, encVal = 0;
  let pOut = 0, pIn = 0;

  setInterval(() => {
    if (nodesVal < 39) { nodesVal++; nodesEl.textContent = nodesVal; }
  }, 400);

  setInterval(() => {
    if (dataVal < 383.5) { dataVal = Math.min(383.5, dataVal + (Math.random() * 5)); dataEl.textContent = dataVal.toFixed(1); }
  }, 300);

  setInterval(() => {
    if (encVal < 100) {
      encVal = Math.min(100, encVal + Math.random() * 2);
      encFill.style.width = encVal + '%';
      encPct.textContent = Math.floor(encVal) + '%';
    }
  }, 500);

  setInterval(() => {
    pOut += Math.floor(Math.random() * 500);
    pIn += Math.floor(Math.random() * 300);
    pktOut.textContent = 'PKT OUT: ' + pOut.toLocaleString();
    pktIn.textContent = 'PKT IN: ' + pIn.toLocaleString();
  }, 200);

  setInterval(() => {
    cpuEl.textContent = (30 + Math.random() * 45).toFixed(0);
  }, 1000);

  // Victim count increment
  const victimEl = document.getElementById('victim-count');
  let victims = 2847;
  setInterval(() => {
    if (Math.random() > 0.7) {
      victims += Math.floor(Math.random() * 3);
      victimEl.textContent = victims.toLocaleString();
    }
  }, 3000);
}

// ===== GLITCH EFFECT =====
function startGlitchEffect() {
  setInterval(() => {
    if (Math.random() > 0.92) { triggerGlitch(); }
  }, 2000);
}

function triggerGlitch() {
  const overlay = document.getElementById('glitch-overlay');
  overlay.style.opacity = '1';
  document.body.style.transform = `translate(${(Math.random() - 0.5) * 4}px, ${(Math.random() - 0.5) * 2}px)`;
  setTimeout(() => {
    overlay.style.opacity = '0';
    document.body.style.transform = '';
  }, 100 + Math.random() * 100);
}

// ===== MOBILE TAB SWITCHING =====
const panelMap = {
  terminal: 'terminal-panel',
  target:   'target-panel',
  weapons:  'weapons-panel',
  network:  'network-panel',
};

function switchTab(name) {
  // Only active on mobile (panels are hidden via CSS)
  const isMobile = window.matchMedia('(max-width:768px)').matches;
  if (!isMobile) return;

  // Update panel visibility
  Object.entries(panelMap).forEach(([key, cls]) => {
    const panel = document.querySelector('.' + cls);
    if (panel) panel.classList.toggle('active-panel', key === name);
  });

  // Update tab button state
  Object.keys(panelMap).forEach(key => {
    const btn = document.getElementById('tab-' + key);
    if (btn) btn.classList.toggle('active', key === name);
  });

  // If switching to network, re-trigger canvas resize so it fills the panel
  if (name === 'network') {
    setTimeout(() => window.dispatchEvent(new Event('resize')), 50);
  }

  // If switching to terminal, focus the input
  if (name === 'terminal') {
    setTimeout(() => document.getElementById('terminal-input')?.focus(), 100);
  }
}

// Init mobile: activate terminal tab on load
function initMobileTabs() {
  if (window.matchMedia('(max-width:768px)').matches) {
    switchTab('terminal');
  }
}

// Make deployWeapon globally accessible
window.deployWeapon = deployWeapon;
window.closeModal = closeModal;
window.switchTab = switchTab;

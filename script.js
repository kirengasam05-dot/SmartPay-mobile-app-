const app = document.getElementById('app');

const order = ['login','home','cards','transfer','request','profile'];
let current = 'login';
let previous = 'login';

const tx = [
  ['Mendy Inc.','Tue, 22 Aug','+ RWF 500.00','green','M'],
  ['Riger Inc.','Wed, 21 Aug','+ RWF 3,224.38','green','R'],
  ['Smart Pay Card','Tue, 20 Aug','- RWF 1,500','red','S'],
  ['Morgan Inc.','Mon, 19 Aug','+ RWF 1,876.90','green','M']
];

function pageIndex(screen){ return order.indexOf(screen) === -1 ? order.indexOf('home') : order.indexOf(screen); }
function go(screen){
  previous = current;
  current = screen;
  render();
}
function toast(msg){
  const t=document.createElement('div');
  t.className='toast';
  t.textContent=msg;
  document.querySelector('.phone').appendChild(t);
  setTimeout(()=>t.remove(),1800);
}
function progress(active){
  return `<div class="steps">${order.map((s,i)=>`<button onclick="go('${s}')" class="${s===active?'on':''}" title="${s}">${i+1}</button>`).join('')}</div>`
}
function nav(active='home'){
  return `<div class="nav">
    <button class="${active==='home'?'active':''}" onclick="go('home')"><span>⌂</span>Home</button>
    <button class="${active==='cards'?'active':''}" onclick="go('cards')"><span>💳</span>Cards</button>
    <button class="${active==='transfer'?'active':''}" onclick="go('transfer')"><span>↔</span>Transfer</button>
    <button class="${active==='profile'?'active':''}" onclick="go('profile')"><span>♙</span>Profile</button>
  </div>`
}
function list(){
  return `<div class="list">${tx.map(x=>`<div class="item"><div class="avatar ${x[3]==='green'?'avatar-green':''}">${x[4]}</div><div class="item-main"><div class="item-title">${x[0]}</div><div class="item-sub">${x[1]}</div></div><div class="money ${x[3]}">${x[2]}</div></div>`).join('')}</div>`
}
function topBar(title, left='home', right='⋮'){
  return `<div class="top"><button class="icon-btn" onclick="go('${left}')">←</button><div class="title small-title">${title}</div><button class="icon-btn" onclick="toast('More options')">${right}</button></div>`
}

const screens={
login:()=>`<div class="screen center login-screen">
    ${progress('login')}
    <div class="brand-block"><div class="logo">S</div><div class="brand">SMART PAY</div><p class="sub">Welcome Back</p></div>
    <input class="input" placeholder="Email Address">
    <input class="input" placeholder="Password" type="password">
    <button class="btn" onclick="go('home')">Login</button>
    <p class="sub">Don't have an account? <button class="link" onclick="go('signup')">Sign Up</button></p>
  </div>`,
signup:()=>`<div class="screen">
    ${topBar('Create Account','login','')}
    <p class="sub">Sign up to start using SmartPay.</p>
    <input class="input" placeholder="Full Name"><input class="input" placeholder="Email Address"><input class="input" placeholder="Phone Number"><input class="input" placeholder="Password" type="password">
    <button class="btn" onclick="go('home')">Create Account</button>
  </div>`,
home:()=>`<div class="screen">
    ${progress('home')}
    <div class="top home-top"><button class="icon-btn menu" onclick="toast('Menu opened')">☰</button><div class="title mini-center">Home</div><button class="profile-dot" onclick="go('profile')"></button></div>
    <div class="card-row"><div class="mini-card cyan"><b>Carnegie Mastercard</b><div>**** **** 2222</div><small>Balance</small><strong>RWF 34,432.09</strong></div><div class="mini-card violet"><b>Jarvis Pepperstone</b><div>**** **** 1234</div><small>Balance</small><strong>RWF 54,161.53</strong></div></div>
    <div class="section-head"><h3>Featured</h3><button class="link" onclick="go('history')">See All</button></div>
    <div class="actions"><button class="action" onclick="toast('Top up selected')"><span>＋</span>Top Up</button><button class="action" onclick="go('cards')"><span>▣</span>Bill</button><button class="action" onclick="go('transfer')"><span>↔</span>Transfer</button><button class="action" onclick="go('request')"><span>↓</span>Request</button></div>
    <div class="section-head"><h3>Last Activity</h3><button class="link" onclick="go('history')">See All</button></div>${list()}${nav('home')}
  </div>`,
cards:()=>`<div class="screen">
    ${progress('cards')}${topBar('Select Card for Transfer','home','○')}
    <div class="cards"><div class="bank-card"><b>Casiano Belvedere</b><div class="card-chip"></div><div class="card-num">**** **** **** 2222</div><p>Balance<br><b>RWF 34,393.98</b></p></div><div class="bank-card purple"><b>Diane Master</b><div class="card-chip"></div><div class="card-num">**** **** **** 3333</div><p>Balance<br><b>RWF 43,432.43</b></p></div><div class="bank-card teal"><b>Nathanael Gown</b><div class="card-chip"></div><div class="card-num">**** **** **** 4444</div><p>Balance<br><b>RWF 98,432.09</b></p></div></div>
    <button class="btn" onclick="go('transfer')">Use Selected Card</button>${nav('cards')}
  </div>`,
transfer:()=>`<div class="screen">
    ${progress('transfer')}${topBar('Transfer','cards','⋮')}
    <label class="sub">CONTACT</label><input class="input" placeholder="Enter phone number">
    <div class="section-head"><h3>Recent Payees</h3></div><div class="contacts">${['Jackson','Jarvis','Niles','Fletch'].map(n=>`<button class="contact" onclick="toast('${n} selected')"><div class="avatar">${n[0]}</div><small>${n}</small></button>`).join('')}</div>
    <label class="sub">AMOUNT</label><div class="amount-card"><button onclick="toast('Reduce amount')">−</button><strong>$1,500</strong><button onclick="toast('Increase amount')">＋</button></div>
    <div class="quick-amounts"><button>$100</button><button>$250</button><button>$500</button><button>$1000</button></div>
    <label class="sub">MESSAGE</label><input class="input" placeholder="Write message">
    <button class="btn" onclick="go('success')">Continue</button>${nav('transfer')}
  </div>`,
request:()=>`<div class="screen">
    ${progress('request')}${topBar('Request','transfer','⋮')}
    <div class="item big"><div class="avatar">D</div><div class="item-main"><div class="item-title">David Wensleyde</div><div class="item-sub">**** **** 1234</div></div><button class="link" onclick="toast('Edit contact')">✎</button></div>
    <div class="request-center"><div class="request-icon">↓</div><h2>Request Money</h2><p class="sub">Choose a contact and send a secure request.</p><button class="btn" onclick="go('success')">Send Request</button></div>
    <div class="section-head"><h3>Request to Contact</h3></div><div class="contacts">${['Natalya','Barry','Hanson','Fletch'].map(n=>`<button class="contact" onclick="toast('${n} selected')"><div class="avatar">${n[0]}</div><small>${n}</small></button>`).join('')}</div>${nav('transfer')}
  </div>`,
success:()=>`<div class="screen center success-screen">
    <div class="success-icon">✓</div><h2>Money Sent Successfully!</h2><p class="sub">Your action is complete. The app gives clear feedback as required by HCI principles.</p>
    <button class="btn" onclick="go('request')">Continue to Request Page</button><button class="btn secondary" onclick="go('home')">Back to Home</button>
  </div>`,
history:()=>`<div class="screen">
    ${topBar('Transaction History','home','')}
    <input class="input" placeholder="Search transactions"><div class="tabs"><button class="active" onclick="toast('All')">All</button><button onclick="toast('Sent')">Sent</button><button onclick="toast('Received')">Received</button></div>${list()}${nav('home')}
  </div>`,
profile:()=>`<div class="screen">
    ${progress('profile')}${topBar('Profile','request','⋮')}
    <div class="profile-card"><div class="profile-avatar"></div><h2>Chaplain Mondov</h2><p>+250 782 555 262</p></div>
    <div class="menu"><button onclick="toast('My Account')">My Account <span>›</span></button><button onclick="toast('Privacy Policy')">Privacy Policy <span>›</span></button><button onclick="toast('Settings')">Settings <span>›</span></button><button onclick="toast('Help Center')">Help Center <span>›</span></button><button onclick="toast('Contact')">Contact <span>›</span></button><button onclick="go('login')" style="color:var(--danger)">Log Out <span>›</span></button></div>${nav('profile')}
  </div>`
};

function render(){
  const direction = pageIndex(current) >= pageIndex(previous) ? 'slide-left' : 'slide-right';
  app.innerHTML = `<div class="page ${direction}">${screens[current]()}</div>`;
}
render();

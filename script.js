// ===== CLOCK =====
function updateClock(){
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString('en-GB');
}
updateClock();
setInterval(updateClock, 1000);

// ===== FILE / TAB SWITCHING =====
const fileNames = {
  home: 'home.js',
  about: 'about.json',
  education: 'education.md',
  projects: 'projects.tsx',
  certificates: 'certificates.yml',
  contact: 'contact.sh'
};

function goToPanel(target){
  // panels
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById(target);
  if(panel) panel.classList.add('active');

  // sidebar files
  document.querySelectorAll('.sb-file').forEach(f => {
    f.classList.toggle('active', f.dataset.target === target);
  });

  // tabs
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.target === target);
  });

  // breadcrumb + status bar
  document.getElementById('breadcrumb').textContent = `ANGELO-PORTFOLIO > ${fileNames[target]}`;
  document.getElementById('activeFileLabel').textContent = fileNames[target];

  // trigger effects on enter
  if(target === 'home') startTypingName();
  if(target === 'contact') startTerminal();
}

document.querySelectorAll('.sb-file').forEach(el => {
  el.addEventListener('click', () => goToPanel(el.dataset.target));
});
document.querySelectorAll('.tab').forEach(el => {
  el.addEventListener('click', (e) => {
    if(e.target.classList.contains('tab-close')){
      e.stopPropagation();
      showToast('Cannot close the last editor group.');
      return;
    }
    goToPanel(el.dataset.target);
  });
});
document.querySelectorAll('[data-goto]').forEach(el => {
  el.addEventListener('click', () => goToPanel(el.dataset.goto));
});

// ===== TYPING EFFECT: HERO NAME =====
let typingStarted = false;
function startTypingName(){
  if(typingStarted) return;
  typingStarted = true;
  const el = document.getElementById('typedName');
  const fullText = 'ANGELO MIGUEL A. ORFANO';
  let i = 0;
  el.textContent = '';
  const interval = setInterval(() => {
    el.textContent += fullText[i];
    i++;
    if(i >= fullText.length) clearInterval(interval);
  }, 70);
}

// ===== TERMINAL TYPED OUTPUT =====
let terminalStarted = false;
function startTerminal(){
  if(terminalStarted) return;
  terminalStarted = true;

  const lines = [
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: 'ANGELO MIGUEL A. ORFANO' },
    { type: 'cmd', text: 'cat contact_info.txt' },
    { type: 'out', text: 'email:  ANGELOORFANOO@GMAIL.COM' },
    { type: 'out', text: 'phone:  09154372023' },
    { type: 'cmd', text: 'echo "thanks for visiting!"' },
    { type: 'out', text: 'thanks for visiting!' }
  ];

  const body = document.getElementById('terminalBody');
  body.textContent = '';
  let lineIndex = 0;

  function typeLine(){
    if(lineIndex >= lines.length) return;
    const line = lines[lineIndex];
    const div = document.createElement('div');
    body.appendChild(div);

    if(line.type === 'cmd'){
      let charIndex = 0;
      const prefix = '<span class="prompt">angelo@portfolio:~$ </span>';
      div.innerHTML = prefix;
      const typeChar = setInterval(() => {
        div.innerHTML = prefix + line.text.slice(0, charIndex + 1);
        charIndex++;
        if(charIndex >= line.text.length){
          clearInterval(typeChar);
          lineIndex++;
          setTimeout(typeLine, 250);
        }
      }, 40);
    } else {
      div.innerHTML = `<span class="out-val">${line.text}</span>`;
      lineIndex++;
      setTimeout(typeLine, 200);
    }
  }
  typeLine();
}

// ===== CONTACT FORM (fake, front-end only) =====
const form = document.getElementById('contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = '$ sending message...';
  setTimeout(() => {
    status.textContent = '$ message sent! (demo only — connect a backend to make this live)';
    showToast('Message sent successfully ✔');
    form.reset();
  }, 900);
});

// ===== TOAST =====
let toastTimeout;
function showToast(msg){
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ===== MOBILE SIDEBAR TOGGLE (activity bar icon) =====
document.querySelectorAll('.ab-icon')[0].addEventListener('click', () => {
  document.querySelector('.sidebar').classList.toggle('open');
});

// ===== INIT =====
startTypingName();

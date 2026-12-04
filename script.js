const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.innerHTML = document.body.classList.contains('light')
    ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
});

const words = ['digital experiences', 'web applications', 'creative solutions', 'AI-powered ideas'];
let wordIndex = 0;
const typedText = document.getElementById('typedText');
setInterval(() => {
  wordIndex = (wordIndex + 1) % words.length;
  typedText.textContent = words[wordIndex];
}, 2200);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));

document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.skill-card').forEach(card => {
      card.style.display = filter === 'all' || card.dataset.category === filter ? 'block' : 'none';
    });
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const email = document.getElementById('visitorEmail').value.trim();
  const message = document.getElementById('visitorMessage').value.trim();
  const recipient = 'your.email@example.com'; // Replace with your email address.
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});

const chatWidget = document.getElementById('chatWidget');
document.getElementById('chatLauncher').addEventListener('click', () => chatWidget.classList.toggle('open'));
document.getElementById('chatClose').addEventListener('click', () => chatWidget.classList.remove('open'));
const chatMessages = document.getElementById('chatMessages');
function addMessage(text, className) {
  const message = document.createElement('div');
  message.className = className;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
function getBotReply(question) {
  const q = question.toLowerCase();
  if (q.includes('education') || q.includes('study') || q.includes('college')) return 'Gayatri completed her BCA from Sanjay Ghodawat University in 2026 and is currently pursuing MCA.';
  if (q.includes('skill') || q.includes('know')) return 'Her learning areas include Python, Java, HTML, CSS, JavaScript, SQL, AI fundamentals and Tableau.';
  if (q.includes('project') || q.includes('work')) return 'Featured projects include Attendly Attendance Tracker, a rule-based chatbot assistant and a calculator application.';
  if (q.includes('contact') || q.includes('email')) return 'Please use the contact section to connect. Remember to replace the sample email address with the correct one.';
  if (q.includes('hello') || q.includes('hi')) return 'Hello! You can ask me about education, skills, projects or contact details.';
  return 'I can answer basic questions about education, skills, projects and contact details. Try asking about one of those topics.';
}
document.getElementById('chatForm').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.getElementById('chatInput');
  const question = input.value.trim();
  if (!question) return;
  addMessage(question, 'user-message');
  input.value = '';
  setTimeout(() => addMessage(getBotReply(question), 'bot-message'), 350);
});

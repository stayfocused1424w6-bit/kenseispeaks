const thoughts = [
  { text: "The most important thing in communication is hearing what isn't said.", source: "Peter Drucker" },
  { text: "We have two ears and one mouth so that we can listen twice as much as we speak.", source: "Epictetus" },
  { text: "People will forget what you said, but people will never forget how you made them feel.", source: "Maya Angelou" },
  { text: "Knowing yourself is the beginning of all wisdom.", source: "Aristotle" },
  { text: "The curious paradox is that when I accept myself just as I am, then I can change.", source: "Carl Rogers" },
  { text: "Seek first to understand, then to be understood.", source: "Stephen R. Covey" }
];
let thoughtIndex = 0;
const thoughtText = document.querySelector('#thought-text');
const thoughtSource = document.querySelector('#thought-source');
const thoughtNumber = document.querySelector('#thought-number');
document.querySelector('#new-thought').addEventListener('click', () => {
  thoughtIndex = (thoughtIndex + 1) % thoughts.length;
  thoughtText.style.opacity = '0';
  window.setTimeout(() => {
    thoughtText.textContent = thoughts[thoughtIndex].text;
    thoughtSource.textContent = `— ${thoughts[thoughtIndex].source}`;
    thoughtNumber.textContent = String(thoughtIndex + 1).padStart(2, '0');
    thoughtText.style.opacity = '1';
  }, 160);
});

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.book-card').forEach((card) => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

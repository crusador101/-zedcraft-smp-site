const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

const copyButton = document.querySelector('#copy-address');
const toast = document.querySelector('.copy-toast');
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('#server-address').textContent.trim());
    toast.textContent = 'Address copied — see you in the world!';
  } catch {
    toast.textContent = 'Select localhost:25565 above and copy it to your server list.';
  }
});

const menu = document.querySelector('#site-menu');
const menuTrigger = document.querySelector('.menu-trigger');

menuTrigger.addEventListener('click', () => menu.showModal());

menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menu.close();
    return;
  }

  if (event.target === menu) {
    const { left, top, right, bottom } = menu.getBoundingClientRect();
    const outside = event.clientX < left || event.clientX > right
      || event.clientY < top || event.clientY > bottom;
    if (outside) menu.close();
  }
});

const motionControl = document.querySelector('.motion-control');

if (motionControl) {
  const portrait = motionControl.closest('.portrait');
  motionControl.addEventListener('click', () => {
    const paused = portrait.classList.toggle('motion-paused');
    motionControl.textContent = paused ? 'Play' : 'Pause';
    motionControl.setAttribute('aria-label', paused ? 'Play name animation' : 'Pause name animation');
  });
}

menuTrigger.setAttribute('aria-expanded', 'false');
menu.addEventListener('close', () => menuTrigger.setAttribute('aria-expanded', 'false'));
menuTrigger.addEventListener('click', () => menuTrigger.setAttribute('aria-expanded', 'true'));

const previewOptions = document.querySelectorAll('[data-preview]');
previewOptions.forEach((option) => {
  option.addEventListener('click', () => {
    previewOptions.forEach((item) => {
      const selected = item === option;
      item.setAttribute('aria-pressed', String(selected));
      document.getElementById(`preview-${item.dataset.preview}`).hidden = !selected;
    });
  });
});

function openArtifact(hash) {
  const artifactId = hash.slice(1);
  if (!['persona-artifact', 'router-artifact'].includes(artifactId)) return;

  const artifact = document.getElementById(artifactId);
  if (artifact) artifact.open = true;
}

openArtifact(location.hash);
window.addEventListener('hashchange', () => openArtifact(location.hash));

document.querySelectorAll('a[href="#persona-artifact"], a[href="#router-artifact"]').forEach((link) => {
  link.addEventListener('click', () => openArtifact(link.hash));
});

document.querySelectorAll('[data-switch]').forEach((group) => {
  const buttons = group.querySelectorAll('[data-view]');
  const panels = group.querySelectorAll('[data-view-panel]');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.viewPanel !== button.dataset.view;
      });
    });
  });
});

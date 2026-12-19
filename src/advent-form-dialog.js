export function openForm(trigger) {
  if (document.getElementById('local-advent-dialog')) return;
  const dialog = document.createElement('dialog');
  dialog.id = 'local-advent-dialog';
  dialog.setAttribute('aria-labelledby', 'local-advent-title');
  const bar = document.createElement('div');
  bar.className = 'local-advent-bar';
  const title = document.createElement('strong');
  title.id = 'local-advent-title';
  title.textContent = 'Zkušební správa adventu';
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = 'Zpět na mapu';
  close.addEventListener('click', () => dialog.close());
  bar.append(title, close);

  const frame = document.createElement('iframe');
  frame.title = 'Formulář adventního okénka';
  frame.src = './tools/advent-form/index.html';
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms');
  // Destroying the frame also discards its draft and local image URLs.
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (trigger.isConnected) trigger.focus();
  }, {once: true});
  dialog.append(bar, frame);
  // Keep the dialog available when the map itself is fullscreen.
  (document.fullscreenElement || document.body).append(dialog);
  try {
    dialog.showModal();
    close.focus();
  } catch (error) {
    dialog.remove();
    throw error;
  }
}

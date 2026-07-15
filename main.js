import { decodeAudioFile } from './audio.js';

const fileInput = document.getElementById('file-input');

fileInput.addEventListener('change', handleFileSelect);

async function handleFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;

  await decodeAudioFile(file);
}
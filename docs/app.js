'use strict';

const entries = document.querySelector('#entries');
const actions = document.querySelector('#actions');
const announce = document.querySelector('#announce');
const entryTemplate = document.querySelector('#entry-template');
const printTemplate = document.querySelector('#print-template');
const printed = document.querySelector('#printed-entries');
const printButton = document.querySelector('#print');
const clearButton = document.querySelector('#clear');
const keys = ['topic', 'contact', 'timing', 'next'];

function readEntry(entry) {
  const notes = Object.fromEntries(
    keys.map((key) => [key, entry.querySelector('[data-key="' + key + '"]').value.trim()]),
  );
  notes.confirmed = entry.querySelector('[data-key="confirmed"]').checked;
  return notes;
}

function hasNotes(notes) {
  return notes.confirmed || keys.some((key) => notes[key]);
}

function readEntries() {
  return [...entries.children].map(readEntry).filter(hasNotes);
}

function updateButtons() {
  clearButton.disabled = entries.children.length === 1 && readEntries().length === 0;
}

function numberEntries() {
  [...entries.children].forEach((entry, index) => {
    const number = index + 1;
    entry.querySelector('legend').textContent = 'Item ' + number;
    const remove = entry.querySelector('.remove');
    remove.setAttribute('aria-label', 'Remove item ' + number);
    remove.hidden = entries.children.length === 1;
  });
  updateButtons();
}

function addEntry(focus = false) {
  const entry = entryTemplate.content.firstElementChild.cloneNode(true);
  entries.append(entry);
  numberEntries();
  if (focus) {
    entry.querySelector('input').focus();
    announce.textContent = 'Item ' + entries.children.length + ' added.';
  }
}

function buildPrintSheet() {
  const notes = readEntries();
  const rows = notes.length ? notes : [{}, {}, {}];
  const items = rows.map((entry, index) => {
    const page = printTemplate.content.firstElementChild.cloneNode(true);
    page.querySelector('h2').textContent = 'Item ' + (index + 1);
    for (const key of keys) {
      const line = page.querySelector('[data-copy="' + key + '"]');
      line.textContent = entry[key] || '';
      line.classList.toggle('print-blank', !entry[key]);
    }
    page.querySelector('[data-copy="confirmed"]').textContent =
      entry.confirmed ? 'Care team confirmed the plan: Yes' : '□  Care team confirmed the plan';
    return page;
  });
  printed.replaceChildren(...items);
}

entries.addEventListener('input', updateButtons);
entries.addEventListener('change', updateButtons);
entries.addEventListener('click', (event) => {
  const button = event.target.closest('.remove');
  if (!button) return;
  const entry = button.closest('.entry');
  if (hasNotes(readEntry(entry)) && !window.confirm('Remove this item and its notes?')) return;
  const nextFocus = entry.nextElementSibling || entry.previousElementSibling;
  const label = entry.querySelector('legend').textContent;
  entry.remove();
  numberEntries();
  nextFocus.querySelector('input').focus();
  announce.textContent = label + ' removed.';
});

document.querySelector('#add').addEventListener('click', () => addEntry(true));
clearButton.addEventListener('click', () => {
  if (readEntries().length && !window.confirm('Clear all items from this page?')) return;
  entries.replaceChildren();
  addEntry();
  entries.querySelector('input').focus();
  announce.textContent = 'Notes cleared.';
});

printButton.addEventListener('click', () => {
  buildPrintSheet();
  window.print();
});
window.addEventListener('beforeprint', buildPrintSheet);
window.addEventListener('afterprint', () => printed.replaceChildren());
window.addEventListener('beforeunload', (event) => {
  if (readEntries().length) event.preventDefault();
});
window.addEventListener('pagehide', () => {
  entries.replaceChildren();
  printed.replaceChildren();
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted && !entries.children.length) addEntry();
});

addEntry();
actions.hidden = false;
printButton.hidden = false;

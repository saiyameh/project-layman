import assert from 'node:assert/strict';
import test from 'node:test';
import { commandExists, commandLookup, detectInstalledEditors } from '../dist/workspace.js';

test('command lookup uses where on Windows and which elsewhere', () => {
  assert.equal(commandLookup('win32'), 'where');
  assert.equal(commandLookup('darwin'), 'which');
  assert.equal(commandLookup('linux'), 'which');
});

test('commandExists finds installed commands and rejects missing ones', () => {
  assert.equal(commandExists('node'), true);
  assert.equal(commandExists('layman-no-such-command-xyz'), false);
});

test('detectInstalledEditors returns only known editor commands', () => {
  const known = ['code', 'cursor', 'zed', 'webstorm', 'idea', 'subl', 'vim', 'nvim'];
  for (const editor of detectInstalledEditors()) {
    assert.ok(known.includes(editor), `unexpected editor: ${editor}`);
  }
});

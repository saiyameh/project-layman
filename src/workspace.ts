import { execa } from 'execa';
import { spawnSync } from 'node:child_process';

const EDITOR_MAP: Record<string, string> = {
  'code': 'VS Code',
  'cursor': 'Cursor',
  'zed': 'Zed',
  'webstorm': 'WebStorm',
  'idea': 'IntelliJ IDEA',
  'subl': 'Sublime Text',
  'vim': 'Vim',
  'nvim': 'Neovim',
};

const GUI_EDITORS = new Set(['code', 'cursor', 'zed', 'webstorm', 'idea', 'subl']);
const NEW_WINDOW_EDITORS = new Set(['code', 'cursor']);

export function commandLookup(platform: NodeJS.Platform = process.platform): string {
  return platform === 'win32' ? 'where' : 'which';
}

export function commandExists(cmd: string, platform: NodeJS.Platform = process.platform): boolean {
  try {
    const { status } = spawnSync(commandLookup(platform), [cmd], { stdio: 'pipe' });
    return status === 0;
  } catch {
    return false;
  }
}

export function detectInstalledEditors(): string[] {
  return Object.keys(EDITOR_MAP).filter(cmd => commandExists(cmd));
}

export async function openInEditor(paths: string[], editorCommand: string): Promise<void> {
  const args: string[] = [];

  if (NEW_WINDOW_EDITORS.has(editorCommand)) {
    args.push('--new-window');
  }

  args.push(...paths);

  const isTerminalEditor = !GUI_EDITORS.has(editorCommand);

  try {
    if (isTerminalEditor) {
      await execa(editorCommand, args, { stdio: 'inherit' });
    } else {
      await execa(editorCommand, args, { detached: true, stdio: 'ignore' });
    }
  } catch {
    throw new Error('Editor not found. Run layman --reset to choose another editor.');
  }
}

export function getEditorDisplayName(cmd: string): string {
  return EDITOR_MAP[cmd] || cmd;
}

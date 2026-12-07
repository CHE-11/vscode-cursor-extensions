import type { SyncLocation } from './settings';

export type ToggleKey = 'autoUpload' | 'autoDownload' | 'syncChats';

export interface SyncAction {
  id: 'upload' | 'download' | 'clearAndUpload' | 'forceUpload' | 'forceDownload' | 'viewLogs' | ToggleKey | 'syncLocation' | 'selectFolder' | 'setToken' | 'chooseGist' | 'editLocal' | 'openSettings' | 'downloadPublic' | 'sharePublic' | 'chatCount' | 'messageCount' | 'how' | 'reset';
  label: string;
  icon: string;
  inOptions: boolean;
  toggle?: ToggleKey;
  on?: string;
  off?: string;
}

const GIST_ONLY = new Set<SyncAction['id']>(['setToken', 'chooseGist', 'downloadPublic', 'sharePublic']);
const FOLDER_ONLY = new Set<SyncAction['id']>(['selectFolder', 'syncChats', 'chatCount', 'messageCount']);

export const syncActions: SyncAction[] = [
  { id: 'upload', label: 'Upload', icon: 'cloud-upload', inOptions: false },
  { id: 'download', label: 'Download', icon: 'cloud-download', inOptions: false },
  { id: 'clearAndUpload', label: 'Clear Gist and Reupload', icon: 'clear-all', inOptions: false },
  { id: 'forceUpload', label: 'Force Upload', icon: 'repo-force-push', inOptions: false },
  { id: 'forceDownload', label: 'Force Download', icon: 'repo-pull', inOptions: false },
  { id: 'viewLogs', label: 'View Sync Logs', icon: 'output', inOptions: false },
];

export const optionActions: SyncAction[] = [
  { id: 'syncLocation', label: 'Sync Location', icon: 'folder', inOptions: true },
  { id: 'selectFolder', label: 'Select Local Folder', icon: 'folder-opened', inOptions: true },
  { id: 'setToken', label: 'Set GitHub Token', icon: 'key', inOptions: true },
  { id: 'chooseGist', label: 'Choose Gist', icon: 'github', inOptions: true },
  { id: 'editLocal', label: 'Edit Local Settings', icon: 'json', inOptions: true },
  { id: 'openSettings', label: 'Open Settings', icon: 'settings-gear', inOptions: true },
  { id: 'downloadPublic', label: 'Download Public Gist', icon: 'cloud-download', inOptions: true },
  { id: 'sharePublic', label: 'Upload to a New Public Gist', icon: 'globe', inOptions: true },
  { id: 'autoUpload', label: 'Toggle Auto Upload', icon: 'sync', inOptions: true, toggle: 'autoUpload', on: 'Auto upload is on.', off: 'Auto upload is off.' },
  { id: 'autoDownload', label: 'Toggle Auto Download', icon: 'sync', inOptions: true, toggle: 'autoDownload', on: 'Auto download is on. It starts with the editor and does not change extensions.', off: 'Auto download is off.' },
  { id: 'syncChats', label: 'Toggle Chat Sync', icon: 'comment-discussion', inOptions: true, toggle: 'syncChats', on: 'Chat sync is on.', off: 'Chat sync is off.' },
  { id: 'chatCount', label: 'Chat Cap', icon: 'list-ordered', inOptions: true },
  { id: 'messageCount', label: 'Per Chat Message Cap', icon: 'comment', inOptions: true },
  { id: 'how', label: 'How to Configure', icon: 'question', inOptions: false },
  { id: 'reset', label: 'Reset', icon: 'trash', inOptions: false },
];

export function optionsMenu(): SyncAction[] {
  return optionActions.filter((action) => action.inOptions);
}

export function actionsFor(location: SyncLocation, actions: SyncAction[]): SyncAction[] {
  const hidden = location === 'folder' ? GIST_ONLY : FOLDER_ONLY;
  return actions.filter((action) => !hidden.has(action.id));
}

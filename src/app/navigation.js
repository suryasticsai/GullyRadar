import { store } from './store.js';

export const TABS = ['map', 'lanes', 'hive', 'ai', 'near', 'chat', 'settings'];

export function switchTab(tab) {
  if (!TABS.includes(tab)) return;
  if (store.getState().activeTab !== tab) {
    store.set({ activeTab: tab });
  }
}

/**
 * The question being written in "Ask Claude", shared by every panel and kept
 * in localStorage. One draft for all tabs: a question written on the natal
 * tab is still in the box after moving to Transits (or after a reload), and
 * it is not cleared by sending, so it can be sent again elsewhere. Clearing
 * the box, or replacing typed text with a suggested question, keeps the old
 * text for one Undo.
 */
const KEY = 'astro-ai-draft';

function read(): string {
  try { return localStorage.getItem(KEY) ?? ''; } catch { return ''; }
}
function write(text: string): void {
  try {
    if (text) localStorage.setItem(KEY, text); else localStorage.removeItem(KEY);
  } catch { /* private mode */ }
}

export const aiDraft = $state<{ text: string; undo: string }>({
  text: typeof localStorage !== 'undefined' ? read() : '',
  undo: '',
});

/** Set the draft (typing, or reusing a saved question). */
export function setDraft(text: string): void {
  aiDraft.text = text;
  aiDraft.undo = '';
  write(text);
}

/**
 * Replace the draft with `text` (a suggested question, or '' to clear),
 * keeping what the user typed for Undo. Suggested questions (`canned`) are
 * not worth an Undo, since a click brings them back.
 */
export function replaceDraft(text: string, canned: readonly string[] = []): void {
  const old = aiDraft.text;
  aiDraft.text = text;
  aiDraft.undo = old.trim() && old !== text && !canned.includes(old) ? old : '';
  write(text);
}

export function undoDraft(): void {
  if (!aiDraft.undo) return;
  aiDraft.text = aiDraft.undo;
  aiDraft.undo = '';
  write(aiDraft.text);
}

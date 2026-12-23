import { describe, expect, it } from 'vitest';
import { aiDraft, replaceDraft, setDraft, undoDraft } from '../src/ai/draft.svelte.js';
import { DEFAULT_NATAL_REQUEST, NATAL_STARTERS } from '../src/interpret/prompts.js';

const canned = NATAL_STARTERS.map(s => s.text);

describe('Ask Claude draft', () => {
  it('starts blank (no suggested question pre-filled)', () => {
    expect(aiDraft.text).toBe('');
  });

  it('a suggestion replacing typed text can be undone', () => {
    setDraft('What does my Saturn return mean for work?');
    replaceDraft(DEFAULT_NATAL_REQUEST, canned);
    expect(aiDraft.text).toBe(DEFAULT_NATAL_REQUEST);
    undoDraft();
    expect(aiDraft.text).toBe('What does my Saturn return mean for work?');
    expect(aiDraft.undo).toBe('');
  });

  it('Clear keeps the typed text for Undo; replacing a suggestion keeps nothing', () => {
    setDraft('my long question');
    replaceDraft('', canned);
    expect(aiDraft.text).toBe('');
    expect(aiDraft.undo).toBe('my long question');
    replaceDraft(canned[1]!, canned);
    replaceDraft(canned[2]!, canned);
    expect(aiDraft.undo).toBe('');
  });

  it('typing drops a pending Undo', () => {
    setDraft('one');
    replaceDraft('', canned);
    setDraft('two');
    expect(aiDraft.undo).toBe('');
  });
});

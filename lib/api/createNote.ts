import { api } from './api';
import type { NewNote, Note } from '@/types/note';

export async function createNote(note: NewNote): Promise<Note> {
  const { data } = await api.post<Note>('/notes', note);
  return data;
}

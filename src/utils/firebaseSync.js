import { ref, set, onValue, get } from 'firebase/database'
import { db } from '../firebase'
import { saveNote, getAllNotes } from './indexedDB'

// Push a single note
export async function pushNoteToCloud(userId, note) {
  const notesRef = ref(db, `notes/${userId}/${note.id}`)
  await set(notesRef, note)
}

// Push all local notes (simple)
export async function pushAllLocalToCloud(userId) {
  const local = await getAllNotes()
  for (const note of local) {
    await pushNoteToCloud(userId, note)
  }
}

// Listen to cloud changes, calling onMerge for each note
export function listenForCloudChanges(userId, onMerge) {
  const notesRef = ref(db, `notes/${userId}`)
  onValue(notesRef, async (snapshot) => {
    const data = snapshot.val()
    if (!data) return
    const notesArray = Object.values(data)
    for (const cloudNote of notesArray) {
      await onMerge(cloudNote)
    }
  })
}

// Publish to public node
export async function publishToPublic(note) {
  const pubRef = ref(db, `public_notes/${note.id}`)
  await set(pubRef, note)
}

// Fetch a public note
export async function fetchPublicNote(noteId) {
  const snap = await get(ref(db, `public_notes/${noteId}`))
  return snap.exists() ? snap.val() : null
}

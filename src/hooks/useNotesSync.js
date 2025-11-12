import { pushAllLocalToCloud, listenForCloudChanges } from '../utils/firebaseSync'
import { getAllNotes, saveNote } from '../utils/indexedDB'
import { auth } from '../firebase'

export default function useNotesSync() {
  async function syncToCloud() {
    const user = auth.currentUser
    if (!user) return
    await pushAllLocalToCloud(user.uid)
  }

  function startListening(onMerge) {
    const user = auth.currentUser
    if (!user) return
    listenForCloudChanges(user.uid, async (cloudNote) => {
      const local = await getAllNotes()
      const found = local.find(n => n.id === cloudNote.id)
      if (!found || cloudNote.lastUpdated > found.lastUpdated) {
        await saveNote(cloudNote)
        onMerge(cloudNote)
      }
    })
  }

  return { syncToCloud, startListening }
}

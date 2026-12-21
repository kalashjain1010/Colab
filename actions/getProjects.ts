import { db, isFirebaseConfigured } from '@/utils/firebase'
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore'
import { Project } from '@/types'
import { toProject } from '@/lib/projects'

const getProjects = async (max?: number): Promise<Project[]> => {
    if (!isFirebaseConfigured) return []
    const ref = collection(db, 'projects')
    const q = max
        ? query(ref, orderBy('created_at', 'desc'), limit(max))
        : query(ref, orderBy('created_at', 'desc'))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((doc) => toProject(doc.id, doc.data()))
}
export default getProjects

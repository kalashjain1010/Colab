import { doc, getDoc } from "firebase/firestore"
import { db, isFirebaseConfigured } from '@/utils/firebase'
import { toProject } from "@/lib/projects"

const getProjectWithId = async (id: string) => {
    if (!id || !isFirebaseConfigured) {
        return null
    }
    const project = await getDoc(doc(db, 'projects', id))
    return project.exists() ? toProject(project.id, project.data()) : null
}
export default getProjectWithId

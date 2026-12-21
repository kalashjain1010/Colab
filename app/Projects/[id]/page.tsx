import getProjectWithId from "@/actions/getProjectWithId"
import getUserWithId from "@/actions/getUserWithId"
import Project from "@/components/Project"

const ProjectWithId = async ({params} : {params : {id: string}}) => {
    const project = await getProjectWithId(params.id)
    let posterName: string | null = null
    if(project){
        const poster = await getUserWithId(project.user_id)
        posterName = poster?.name ?? null
    }
    return (
        <Project project={project} posterName={posterName} />
    )
}
export default ProjectWithId

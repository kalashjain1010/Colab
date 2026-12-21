import getProjectWithId from "@/actions/getProjectWithId"
import ApplicantClient from "./ApplicantClient"

const Applicants = async ({params}: {params: {id: string}}) => {
    const project = await getProjectWithId(params.id)
    return (
        <ApplicantClient project={project} />
    )
}
export default Applicants

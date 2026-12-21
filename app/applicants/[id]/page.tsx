import getProjectWithId from "@/actions/getProjectWithId"
import ApplicantClient from "./ApplicantClient"

const Applicants = async ({params}: {params: Promise<{id: string}>}) => {
    const project = await getProjectWithId((await params).id)
    return (
        <ApplicantClient project={project} />
    )
}
export default Applicants

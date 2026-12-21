import ProfileCient from './ProfileCient'
import getUserWithId from '@/actions/getUserWithId'

const Profile = async ({params} : {params: {id: string}}) => {
    const user = await getUserWithId(params.id)
    const userDetails = user ? { id: user.id, name: user.name } : null
    return (
        <ProfileCient userDetails={userDetails} />
    )
}
export default Profile

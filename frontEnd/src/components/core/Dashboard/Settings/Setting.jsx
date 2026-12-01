
import ChangeProfilePicture from "./ChangeProfilePicture";
import ProfileInformation from "./ProfileInformation";

const Setting = () => {
    return(
        <div>
            <h1 className="text-white text-3xl font-semibold mb-4">Edit profile</h1>

            {/* Change profile picture */}
            <ChangeProfilePicture/>

            {/*Profile Information */}
            <ProfileInformation/>

            {/* Change Password */}

            {/* Delete Account */}
            

        </div>
    )
}

export default Setting;

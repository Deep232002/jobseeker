import { MapPin, Briefcase, Phone, Mail } from "lucide-react";

const UserProfile = () => {
  return (
    <div className="mx-auto my-10 flex justify-center">
      <div className="w-[80%] min-h-[240px] p-6
                flex items-center gap-6
                bg-white rounded-2xl
                shadow-lg ">

        {/* Profile Image */}
        <div className="flex justify-center items-center">
          <img
            src="/vite.svg"
            alt="profile"
            className="h-[130px] w-[130px] rounded-full"
          />
        </div>

        {/* Profile Info */}
        <div className="mt-4 w-[50%]">
          <h2 className="text-2xl font-semibold text-gray-800 border-b border-gray-200 pb-2">
            Deepak
          </h2>

          <div className="w-full flex gap-8 text-gray-600 mt-5">
            
            {/* Left Info */}
            <div className="w-[50%] mt-2 space-y-1 border-r border-gray-200 pr-10">
              <p className="flex items-center gap-2 p-2">
                <MapPin size={16} className="text-gray-500" />
                New Delhi, India
              </p>

              <p className="flex items-center gap-2 p-2">
                <Briefcase size={16} className="text-gray-500" />
                Fresher
              </p>
            </div>

            {/* Right Info */}
            <div className="w-[50%] mt-2 space-y-1">
              <p className="flex items-center gap-2 p-2">
                <Phone size={16} className="text-gray-500" />
                Phone no.
              </p>

              <p className="flex items-center gap-2 p-2">
                <Mail size={16} className="text-gray-500" />
                Email id
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

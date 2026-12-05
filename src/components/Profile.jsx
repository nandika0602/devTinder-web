import React from "react";
import EditProfile from "./EditProfile";
import { useSelector } from "react-redux";

const Profile = () => {
  const data = useSelector((store) => store?.user?.data ?? null);

  return (
    data?.data && (
      <div>
        <EditProfile user={data?.data} />
      </div>
    )
  );
};

export default Profile;

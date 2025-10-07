import React from 'react';
import "./Profile.css";

const Profile = ({ profile }) => {
    if (!profile) {
        return <div>加载中...</div>;
    }

    return (
        <div className="profile-container u-text-center">
            <div className="profile-state-container">
                <h3 className="profile-state-element">姓名: {profile.name}</h3>
                <h3 className="profile-state-element">金钱: {profile.money}</h3>
                <h3 className="profile-state-element">经验: {profile.experience}</h3>
                <h3 className="profile-state-element">等级: {profile.level}</h3>
            </div>
            <img className="profile-image" src={profile.image} alt={profile.name} />
        </div>
    );
};

export default Profile;

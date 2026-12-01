import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { API_URL } from "../api/config";

const TestPage = () => {
  const [profileInfo, setProfileInfo] = useState(null);

  const nav = useNavigate();

  const fetchProfileInfo = async () => {
    const resp = await fetch(`${API_URL}/profile/me/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("access")}`
      }
    });

    if (!resp.ok) {
      if (resp.status === 401) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        nav("/login");
        return;
      }
      alert("An error occured!");
      return;
    }

    const data = await resp.json();
    setProfileInfo(data[0]);
    console.log(data[0]);
  };

  useEffect(() => {
    fetchProfileInfo();
  }, []);

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    nav("/login"); // can't we remove this line?
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <h2>You're logged in!</h2>
        <button type="button" onClick={logout}>Logout</button>
      </div>
      <div>
        <h2>My profile info:</h2>
        <ul className="bg-green-400">
          <li>Bio: {profileInfo?.bio}</li>
          <li>Headline: {profileInfo?.headline}</li>
          <li>LinkedIn: {profileInfo?.linkedin_url}</li>
          <li>Location: {profileInfo?.location}</li>
          <li>Phone: {profileInfo?.phone}</li>
          <li>Website: {profileInfo?.website}</li>
        </ul>
      </div>
    </>
  );
};

export default TestPage;

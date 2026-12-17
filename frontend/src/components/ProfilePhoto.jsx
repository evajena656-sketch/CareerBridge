import React, { useRef, useState, useEffect } from "react";
import { Camera, Trash2 } from "lucide-react";
import "./ProfilePhoto.css";

const API_URL = "http://localhost:8080/api/students/profile/photo";

function getInitials(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].charAt(0).toUpperCase();

  return (
    words[0].charAt(0) +
    words[words.length - 1].charAt(0)
  ).toUpperCase();
}

function ProfilePhoto({ name = "Student" }) {
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Load saved photo from backend after page refresh
  useEffect(() => {
    let active = true;

    const loadPhoto = async () => {
      try {
        const response = await fetch(API_URL, {
          method: "GET",
          credentials: "include",
          cache: "no-store"
        });

        if (!response.ok) return;

        const imageBlob = await response.blob();

        if (active && imageBlob.size > 0) {
          setPhoto(URL.createObjectURL(imageBlob));
        }
      } catch (error) {
        console.error("Could not load profile photo:", error);
      }
    };

    loadPhoto();

    return () => {
      active = false;
    };
  }, []);

  // Clean up temporary browser image URLs
  useEffect(() => {
    return () => {
      if (photo) {
        URL.revokeObjectURL(photo);
      }
    };
  }, [photo]);

  // Upload photo to backend
  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Photo size must be under 5 MB.");
      event.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        credentials: "include",
        body: formData
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Photo upload failed.");
      }

      setPhoto(URL.createObjectURL(file));

    } catch (error) {
      alert(error.message || "Could not upload profile photo.");
    } finally {
      setLoading(false);
      event.target.value = "";
    }
  };

  // Permanently remove photo from backend
  const handleRemovePhoto = async () => {
    if (!photo) return;

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "DELETE",
        credentials: "include"
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not remove photo.");
      }

      setPhoto(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

    } catch (error) {
      alert(error.message || "Could not remove profile photo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-photo-wrapper">

      <div className="profile-photo-circle">
        {photo ? (
          <img
            src={photo}
            alt={`${name}'s profile`}
            className="profile-photo-image"
          />
        ) : (
          <div className="profile-initials">
            {getInitials(name)}
          </div>
        )}
      </div>

      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        ref={fileInputRef}
        onChange={handlePhotoChange}
        hidden
      />

      <button
        type="button"
        className="profile-camera-button"
        onClick={() => fileInputRef.current?.click()}
        aria-label="Change profile photo"
        title="Change profile photo"
        disabled={loading}
      >
        <Camera size={19} />
      </button>

      <button
        type="button"
        className="profile-remove-button"
        onClick={handleRemovePhoto}
        aria-label="Remove profile photo"
        title="Remove profile photo"
        disabled={loading || !photo}
      >
        <Trash2 size={18} />
      </button>

    </div>
  );
}

export default ProfilePhoto;
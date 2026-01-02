import { axiosInstance } from "./axiosInstance";

export const uploadImage = async (avatarFile) => {
  try {
    const formData = new FormData();
    formData.append("image", avatarFile); // field name MUST be "image"

    const uploadRes = await axiosInstance.post(
      "/api/auth/upload",
      formData,{
        headers:{
            "Content-Type":"multipart/form-data"
        }
      }
    );

    return uploadRes; // ✅ return URL
  } catch (error) {
    console.error("Image upload failed:", error);
    throw error;
  }
};

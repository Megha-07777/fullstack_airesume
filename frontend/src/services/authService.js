import API from "./api";

// REGISTER USER
export const registerUser = async (userData) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
};

// LOGIN USER
export const loginUser = async (userData) => {
    const response = await API.post("/auth/login", userData);
    return response.data;
};

// GOOGLE LOGIN
export const googleLoginUser = async (credential) => {
    const response = await API.post("/auth/google", {
        credential
    });
    return response.data;
};
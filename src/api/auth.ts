import { apiClient } from "./client";
import { AuthUser } from "../store/authStore";

export type LoginResponse = {
  accessToken: string;
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email?: string;
  image?: string;
};

export const login = async (username: string, password: string) => {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", {
    username,
    password
  });

  const user: AuthUser = {
    id: data.id,
    username: data.username,
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    image: data.image
  };

  return {
    accessToken: data.accessToken,
    user
  };
};

export type ProfileResponse = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  image?: string;
  email: string;
  gender: string;
};

export const getProfile = async () => {
  const { data } = await apiClient.get<ProfileResponse>("/auth/me");
  return data;
};

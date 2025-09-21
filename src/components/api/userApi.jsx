import axios from "axios";

// Base URL of your Express API
const BASE_URL = "http://localhost:3000/users";

export const getUsers = async () => {
  return await axios.get(BASE_URL);
};

export const addUser = async (user) => {
  return await axios.post(BASE_URL, user);
};

export const updateUser = async (id, user) => {
  return await axios.put(`${BASE_URL}/${id}`, user);
};

export const deleteUser = async (id) => {
  return await axios.delete(`${BASE_URL}/${id}`);
};

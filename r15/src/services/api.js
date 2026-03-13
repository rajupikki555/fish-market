import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080"
});

export const getFish = () => API.get("/fish");

export const addFish = (fish) => API.post("/fish", fish);
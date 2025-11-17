import { atom } from "recoil";

const stored = JSON.parse(localStorage.getItem("tasks")) || [];

export const tasksAtom = atom({
  key: "tasksAtom",
  default: stored,
});

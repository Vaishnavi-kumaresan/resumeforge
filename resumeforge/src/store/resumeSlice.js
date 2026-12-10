import { createSlice, nanoid } from "@reduxjs/toolkit";

// Blank item factories: one per array section.
const blank = {
  skills: () => ({ id: nanoid(), name: "" }),
  experience: () => ({ id: nanoid(), company: "", role: "", start: "", end: "", description: "" }),
  education: () => ({ id: nanoid(), school: "", degree: "", start: "", end: "" }),
};

export const sampleResume = {
  personal: {
    fullName: "Asha Verma",
    title: "Frontend Engineer",
    email: "asha.verma@email.com",
    phone: "+91 98765 43210",
    location: "Pune, India",
    website: "github.com/ashaverma",
    summary: "Frontend engineer with 4 years of experience building data-heavy interfaces in React. Cares about accessible, fast, well-tested UI.",
  },
  skills: ["React", "Redux Toolkit", "TypeScript", "Tailwind CSS", "Jest", "Git"].map((name) => ({ id: nanoid(), name })),
  experience: [
    { id: nanoid(), company: "Northwind Labs", role: "Frontend Engineer", start: "2023", end: "Present",
      description: "Led migration of a 60-screen dashboard to React and Redux Toolkit.\nCut initial load time by 38% through code splitting.\nMentored two junior developers." },
    { id: nanoid(), company: "Brightside Apps", role: "Junior Developer", start: "2021", end: "2023",
      description: "Built reusable form components used across 5 products.\nWrote integration tests that raised coverage from 40% to 82%." },
  ],
  education: [{ id: nanoid(), school: "Savitribai Phule Pune University", degree: "B.E. Computer Engineering", start: "2017", end: "2021" }],
};

export const emptyResume = {
  personal: { fullName: "", title: "", email: "", phone: "", location: "", website: "", summary: "" },
  skills: [blank.skills()],
  experience: [blank.experience()],
  education: [blank.education()],
};

const resumeSlice = createSlice({
  name: "resume",
  initialState: sampleResume,
  reducers: {
    updatePersonal(state, { payload: { field, value } }) {
      state.personal[field] = value;
    },
    addItem(state, { payload: section }) {
      state[section].push(blank[section]());
    },
    removeItem(state, { payload: { section, id } }) {
      state[section] = state[section].filter((i) => i.id !== id);
    },
    updateItem(state, { payload: { section, id, field, value } }) {
      const item = state[section].find((i) => i.id === id);
      if (item) item[field] = value;
    },
    moveItem(state, { payload: { section, id, dir } }) {
      const list = state[section];
      const i = list.findIndex((x) => x.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= list.length) return;
      [list[i], list[j]] = [list[j], list[i]];
    },
    resetResume: () => emptyResume,
    loadSample: () => sampleResume,
  },
});

export const { updatePersonal, addItem, removeItem, updateItem, moveItem, resetResume, loadSample } = resumeSlice.actions;
export default resumeSlice.reducer;

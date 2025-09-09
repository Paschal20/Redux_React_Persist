import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: "Anon",
};

const NameSlice = createSlice({
  name: "NameSlice",
  initialState,
  reducers: {
    A_user: (state) => {
      state.value = "user";
    },
    Admin: (state) => {
      state.value = "Admin";
    },
    SuperAdmin: (state) => {
      state.value = "SuperAdmin";
    },
  },
});

export const { A_user, Admin, SuperAdmin } = NameSlice.actions;
export default NameSlice.reducer;

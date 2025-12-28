import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notification",
  initialState: {
    token: null,
  },
  reducers: {
    setPushToken: (state, action) => {
      state.token = action.payload;
    },
  },
});

export const { setPushToken } = notificationSlice.actions;
export default notificationSlice.reducer;
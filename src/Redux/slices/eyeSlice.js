// src/Redux/slices/eyeSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  visible: true,
};

const eyeSlice = createSlice({
  name: 'eye',
  initialState,
  reducers: {
    toggleEye: (state) => {
      state.visible = !state.visible;
    },
    showEye: (state) => {
      state.visible = true;
    },
    hideEye: (state) => {
      state.visible = false;
    },
  },
});

export default eyeSlice.reducer;
export const { toggleEye, showEye, hideEye } = eyeSlice.actions;

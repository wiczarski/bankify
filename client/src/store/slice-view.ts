import {createSlice, PayloadAction} from "@reduxjs/toolkit";

type ViewState = {
  navHeight: number;
  leftBarWidth: number;
};

const initialState: ViewState = {navHeight: 100, leftBarWidth: 250};

const viewSlice = createSlice({
  name: "view",
  initialState,
  reducers: {
    setNavHeight(state, action: PayloadAction<number>) {
      state.navHeight = action.payload;
    },
    setLeftBarWidth(state, action: PayloadAction<number>) {
      state.leftBarWidth = action.payload;
    },
  },
});

export const viewActions = viewSlice.actions;
export default viewSlice.reducer;

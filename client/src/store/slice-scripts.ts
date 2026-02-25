import {createSlice} from "@reduxjs/toolkit";
import dummyUser, {DummyUser} from "../util/dummyUser";

const initialState: DummyUser = dummyUser;

const scriptsSlice = createSlice({
  name: "scripts",
  initialState,
  reducers: {},
});

export const scriptsActions = scriptsSlice.actions;
export default scriptsSlice.reducer;

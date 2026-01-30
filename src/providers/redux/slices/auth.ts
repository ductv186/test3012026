// ** Redux Imports
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

type UserDataType = {
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: "ADMIN" | "USER";
};

type State = {
  user: UserDataType | null;
};

const initialState: State = {
  user: null,
};

export const appAuthSlice = createSlice({
  name: "appAuth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserDataType | null>) => {
      state.user = action.payload;

      return state;
    },
  },
});

export const { setUser } = appAuthSlice.actions;

export default appAuthSlice.reducer;

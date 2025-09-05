import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  user: null,
  loading: true,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.error = null;
      localStorage.clear()
      sessionStorage.clear()
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout } =
  authSlice.actions;

// Async login action
export const login = (username, password) => async (dispatch) => {
  dispatch(loginStart());
  try {
    const server = import.meta.env.VITE_SERVER;

    const res = await fetch(`${server}/api/v1/security/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data?.error);
    localStorage.setItem("authorization", data?.accessToken);
    sessionStorage.setItem("adminData", JSON.stringify(data?.admin))
    dispatch(loginSuccess(data.admin));
  } catch (error) {
    console.log(error);
    dispatch(loginFailure(error?.error || "Could Not Login!"));
  }
};

export default authSlice.reducer;

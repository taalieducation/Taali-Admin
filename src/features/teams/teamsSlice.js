import { createSlice } from "@reduxjs/toolkit";
import { DelData } from "../../utils/Fetch";

const initialState = {
  teams: [],
  loading: false,
  error: null,
};

const teamsSlice = createSlice({
  name: "teams",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setTeams: (state, action) => {
      state.teams = action.payload;
      state.loading = false;
    },
    addTeamMember: (state, action) => {
      state.teams.push(action.payload);
      state.loading = false;
    },
    updateTeamMember: (state, action) => {
      const index = state.teams.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) {
        state.teams[index] = action.payload;
      }
      state.loading = false;
    },
    deleteTeamMember: (state, action) => {
      state.teams = state.teams.filter((t) => t._id !== action.payload);
      state.loading = false;
    },
  },
});

export const {
  setLoading,
  setTeams,
  addTeamMember,
  updateTeamMember,
  deleteTeamMember,
} = teamsSlice.actions;

export const saveTeamMember = (member) => async (dispatch) => {
  await dispatch(setLoading(true));
  const form = new FormData();

  const delImage = member.deleteImage;
  const copy = { ...member };
  delete copy.deleteImage;

  for (const key in copy) {
    if (copy[key]) {
      form.append(key, copy[key]);
    }
  }

  const res = await PostData(
    `/api/v1/admin/team${
      delImage && !copy.cover ? `?oldfile=${delImage}` : ""
    }`,
    form,
    {}
  );
  if (team?._id) {
    await dispatch(updateTeamMember(res.data));
  } else {
    await dispatch(addTeamMember(res.data));
  }
};

export const removeTeamMember = (id) => async (dispatch) => {
  await dispatch(setLoading(true));
  await DelData(`/api/v1/admin/team/${id}`);
  await dispatch(deleteTeamMember(id));
};

export default teamsSlice.reducer;

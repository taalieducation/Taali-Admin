import { createSlice } from "@reduxjs/toolkit";
import { DelData, PostData } from "../../utils/Fetch";

const initialState = {
  projects: [],
  loading: false,
  error: null,
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setProjects: (state, action) => {
      state.projects = action.payload;
      state.loading = false;
    },
    addProject: (state, action) => {
      state.projects.push(action.payload);
      state.loading = false;
    },
    updateProject: (state, action) => {
      const index = state.projects.findIndex(
        (p) => p._id === action.payload._id
      );
      if (index !== -1) {
        state.projects[index] = action.payload;
      }
      state.loading = false;
    },
    deleteProject: (state, action) => {
      state.projects = state.projects.filter((p) => p._id !== action.payload);
      state.loading = false;
    },
  },
});

export const {
  setLoading,
  setProjects,
  addProject,
  updateProject,
  deleteProject,
} = projectsSlice.actions;

export const saveProject = (project) => async (dispatch) => {
  await dispatch(setLoading(true));
  const form = new FormData();

  const delImage = project.deleteImage;
  const copy = { ...project };
  delete copy.deleteImage;

  for (const key in copy) {
    if (copy[key]) {
      form.append(key, copy[key]);
    }
  }

  const res = await PostData(
    `/api/v1/admin/project${
      delImage && !copy.cover ? `?oldfile=${delImage}` : ""
    }`,
    form,
    {}
  );
  if (!res?.error) {
    if (project?._id) {
      await dispatch(updateProject(res.data));
    } else {
      await dispatch(addProject(res.data));
    }
  } else {
    return alert(res?.error || "Internal Errors!");
  }
};

export const removeProject = (id) => async (dispatch) => {
  await dispatch(setLoading(true));
  await DelData(`/api/v1/admin/project/${id}`);
  await dispatch(deleteProject(id));
};

export default projectsSlice.reducer;

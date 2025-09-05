import { createSlice } from "@reduxjs/toolkit";
import { DelData, PostData } from "../../utils/Fetch";

const initialState = {
  partners: [],
  loading: false,
  error: null,
};

const partnersSlice = createSlice({
  name: "partners",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setPartners: (state, action) => {
      state.partners = action.payload;
      state.loading = false;
    },
    addPartner: (state, action) => {
      state.partners.push(action.payload);
      state.loading = false;
    },
    updatePartner: (state, action) => {
      const index = state.partners.findIndex(
        (p) => p._id === action.payload._id
      );
      if (index !== -1) {
        state.partners[index] = action.payload;
      }
      state.loading = false;
    },
    deletePartner: (state, action) => {
      state.partners = state.partners.filter((p) => p._id !== action.payload);
      state.loading = false;
    },
  },
});

export const {
  setLoading,
  setPartners,
  addPartner,
  updatePartner,
  deletePartner,
} = partnersSlice.actions;

export const savePartner = (partner) => async (dispatch) => {
  await dispatch(setLoading(true));
  const form = new FormData();

  const delImage = partner.deleteImage;
  const copy = { ...partner };
  delete copy.deleteImage;

  for (const key in copy) {
    if (copy[key]) {
      form.append(key, copy[key]);
    }
  }

  const res = await PostData(
    `/api/v1/admin/partner${
      delImage && !copy.icon ? `?oldfile=${delImage}` : ""
    }`,
    form,
    {}
  );
  if (!res.error) {
    if (partner?._id) {
      await dispatch(updatePartner(res.data));
    } else {
      await dispatch(addPartner(res.data));
    }
  } else {
    return alert(res?.error || "Internal Errors!");
  }
};

export const removePartner = (id) => async (dispatch) => {
  await dispatch(setLoading(true));
  await DelData(`/api/v1/admin/partner/${id}`);
  await dispatch(deletePartner(id));
};

export default partnersSlice.reducer;

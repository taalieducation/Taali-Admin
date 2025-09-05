import { createSlice } from "@reduxjs/toolkit";
import { DelData, PostData } from "../../utils/Fetch";

const initialState = {
  gallery: [],
  loading: false,
  error: null,
};

const gallerySlice = createSlice({
  name: "gallery",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setGallery: (state, action) => {
      state.gallery = action.payload;
      state.loading = false;
    },
    addGalleryItem: (state, action) => {
      state.gallery.push(action.payload);
      state.loading = false;
    },
    updateGalleryItem: (state, action) => {
      const index = state.gallery.findIndex(
        (g) => g._id === action.payload._id
      );
      if (index !== -1) {
        state.gallery[index] = action.payload;
      }
      state.loading = false;
    },
    deleteGalleryItem: (state, action) => {
      state.gallery = state.gallery.filter((g) => g._id !== action.payload);
      state.loading = false;
    },
  },
});

export const {
  setLoading,
  setGallery,
  addGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} = gallerySlice.actions;

export const saveGalleryItem = (item) => async (dispatch) => {
  await dispatch(setLoading(true));
  const form = new FormData();

  const delImage = item.deleteImage;
  const copy = { ...item };
  delete copy.deleteImage;

  for (const key in copy) {
    if (copy[key]) {
      form.append(key, copy[key]);
    }
  }

  const res = await PostData(
    `/api/v1/admin/gallery${
      delImage && !copy.image ? `?oldfile=${delImage}` : ""
    }`,
    form,
    {}
  );
  if (!res.error) {
    if (item?._id) {
      await dispatch(updateGalleryItem(res?.data));
    } else {
      await dispatch(addGalleryItem(res?.data));
    }
  } else {
    return alert(res?.error || "Internal Errors!");
  }
};

export const removeGalleryItem = (id) => async (dispatch) => {
  await dispatch(setLoading(true));
  await DelData(`/api/v1/admin/gallery/${id}`);
  await dispatch(deleteGalleryItem(id));
};

export default gallerySlice.reducer;

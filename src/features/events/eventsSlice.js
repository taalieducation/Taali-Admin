import { createSlice } from "@reduxjs/toolkit";
import { DelData, PostData } from "../../utils/Fetch";

const initialState = {
  events: [],
  loading: false,
  error: null,
};

const eventsSlice = createSlice({
  name: "events",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setEvents: (state, action) => {
      state.events = action.payload;
      state.loading = false;
    },
    addEvent: (state, action) => {
      state.events.push(action.payload);
      state.loading = false;
    },
    updateEvent: (state, action) => {
      const index = state.events.findIndex((e) => e._id === action.payload._id);
      if (index !== -1) {
        state.events[index] = action.payload;
      }
      state.loading = false;
    },
    deleteEvent: (state, action) => {
      state.events = state.events.filter((e) => e._id !== action.payload);
      state.loading = false;
    },
  },
});

export const { setLoading, setEvents, addEvent, updateEvent, deleteEvent } =
  eventsSlice.actions;

export const saveEvent = (event) => async (dispatch) => {
  await dispatch(setLoading(true));
  const form = new FormData();

  const delImage = event.deleteImage;
  const copy = { ...event };
  delete copy.deleteImage;

  for (const key in copy) {
    if (copy[key]) {
      form.append(key, copy[key]);
    }
  }

  const res = await PostData(
    `/api/v1/admin/event${
      delImage && !copy.cover ? `?oldfile=${delImage}` : ""
    }`,
    form,
    {}
  );
  if (!res?.error) {
    if (event?._id) {
      await dispatch(updateEvent(res.data));
    } else {
      await dispatch(addEvent(res.data));
    }
  } else {
    return alert(res?.error || "Internal Errors!");
  }
};

export const removeEvent = (id) => async (dispatch) => {
  await dispatch(setLoading(true));
  await DelData(`/api/v1/admin/event/${id}`);
  await dispatch(deleteEvent(id));
};

export default eventsSlice.reducer;

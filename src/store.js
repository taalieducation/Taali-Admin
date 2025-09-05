import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice';
import partnersReducer from './features/partners/partnersSlice';
import teamsReducer from './features/teams/teamsSlice';
import eventsReducer from './features/events/eventsSlice';
import projectsReducer from './features/projects/projectsSlice';
import galleryReducer from './features/gallery/gallerySlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    partners: partnersReducer,
    teams: teamsReducer,
    events: eventsReducer,
    projects: projectsReducer,
    gallery: galleryReducer,
  },
});

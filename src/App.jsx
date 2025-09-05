import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import RouteTracker from "./components/RouteTracker";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./store.js";

// Pages
import Login from "./pages/Login.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Overview from "./pages/Overview.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import Partners from "./pages/Partners.jsx";
import PartnerForm from "./pages/PartnerForm.jsx";
import Teams from "./pages/Teams.jsx";
import TeamForm from "./pages/TeamForm.jsx";
import Events from "./pages/Events.jsx";
import EventForm from "./pages/EventForm.jsx";
import Projects from "./pages/Projects.jsx";
import ProjectForm from "./pages/ProjectForm.jsx";
import Research from "./pages/Research.jsx";
import Gallery from "./pages/Gallery.jsx";
import GalleryForm from "./pages/GalleryForm.jsx";
import Settings from "./pages/Settings.jsx";
import {
  loginFailure,
  loginStart,
  loginSuccess,
} from "./features/auth/authSlice.js";
import { GetData } from "./utils/Fetch.js";
import NotUnlocked from "./pages/NotUnlocked.jsx";
import Loading from "./components/Loading.jsx";

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const loading = useSelector((state) => state.auth.loading);

  // Don't redirect until authentication check is complete
  if (loading) {
    // You can return a loading spinner here if you want
    return <Loading />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }
  return children;
};

const PublicRoute = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const loading = useSelector((state) => state.auth.loading);

  // Don't redirect until authentication check is complete
  if (loading) {
    // You can return a loading spinner here if you want
    return <Loading />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }
  return children;
};

const AppRoutes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const ReqLogin = async () => {
      dispatch(loginStart());

      const adminDataString = sessionStorage.getItem("adminData");
      if (adminDataString) {
        try {
          const adminObject = JSON.parse(adminDataString);
          if (adminObject && localStorage.getItem("authorization")) {
            dispatch(loginSuccess(adminObject));
            return;
          }
        } catch (e) {
          console.log("NOT AN STRING!");
        }
      }

      const data = await GetData("/api/v1/security/get-admin");
      if (data.error) {
        dispatch(loginFailure(data.error));
        return;
      } else {
        sessionStorage.setItem("adminData", JSON.stringify(data?.admin));
        dispatch(loginSuccess(data.admin));
        return;
      }
    };

    ReqLogin();
  }, []);

  return (
    <Router>
      {/* Route tracker component to preserve routes on page reload */}
      <RouteTracker />
      <Dashboard>
        <Routes>
          {/* Public routes */}
          <Route
            path="/"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <PublicRoute>
                <ForgotPassword />
              </PublicRoute>
            }
          />

          {/* Dashboard / protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <NotUnlocked />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/about-us"
            element={
              <ProtectedRoute>
                <AboutUs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/partners"
            element={
              <ProtectedRoute>
                <Partners />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/partners/:id"
            element={
              <ProtectedRoute>
                <PartnerForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/teams"
            element={
              <ProtectedRoute>
                <Teams />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/teams/:id"
            element={
              <ProtectedRoute>
                <TeamForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/events"
            element={
              <ProtectedRoute>
                <Events />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/events/:id"
            element={
              <ProtectedRoute>
                <EventForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/projects"
            element={
              <ProtectedRoute>
                <Projects />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/projects/:id"
            element={
              <ProtectedRoute>
                <ProjectForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/research"
            element={
              <ProtectedRoute>
                <Research />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/gallery"
            element={
              <ProtectedRoute>
                <Gallery />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/gallery/:id"
            element={
              <ProtectedRoute>
                <GalleryForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Dashboard>
    </Router>
  );
};

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <AppRoutes />
      </div>
    </Provider>
  );
}

export default App;

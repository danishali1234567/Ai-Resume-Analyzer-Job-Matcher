
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UploadResume from "./pages/UploadResume";
import Analysis from "./pages/Analysis";
import History from "./pages/History";
import Profile from "./pages/Profile";

import "./styles.css";

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-area">
        <Navbar />
        {children}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route
              path="/"
              element={<Layout><Dashboard /></Layout>}
            />

            <Route
              path="/upload"
              element={<Layout><UploadResume /></Layout>}
            />

            <Route
              path="/analysis"
              element={<Layout><div className="dashboard-content">Select an analysis from History.</div></Layout>}
            />

            <Route
              path="/analysis/:id"
              element={<Layout><Analysis /></Layout>}
            />

            <Route
              path="/history"
              element={<Layout><History /></Layout>}
            />

            <Route
              path="/profile"
              element={<Layout><Profile /></Layout>}
            />
          </Route>

          <Route
            path="*"
            element={<div className="loading">404 - Page Not Found</div>}
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

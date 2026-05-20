import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

/* PAGES */
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Insights from "./pages/Insights";
import Profile from "./pages/Profile";
import EmergencyHelp from "./pages/EmergencyHelp";
import ChatSupport from "./pages/ChatSupport";


import MoodQuiz from "./pages/MoodQuiz";

import JournalAll from "./pages/JournalAll";
import JournalCalendar from "./pages/JournalCalendar";
import TodoBoard from "./pages/TodoBoard";

// ADD ROUTE IN App.js

import PetCompanion from "./pages/PetCompanion";


/* COMPONENTS */
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>

      <Routes>

        {/* ==================================
            PUBLIC ROUTES
        ================================== */}

        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        <Route
          path="/journals"
          element={<JournalAll />}
        />

        {/* ==================================
            PROTECTED ROUTES
        ================================== */}

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/insights"
          element={
            <ProtectedRoute>
              <Insights />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/help"
          element={
            <ProtectedRoute>
              <EmergencyHelp />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <ChatSupport />
            </ProtectedRoute>
          }
        />

        
       

        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <MoodQuiz />
            </ProtectedRoute>
          }
        />

       

        <Route
          path="/calendar"
          element={
            <ProtectedRoute>
              <JournalCalendar />
            </ProtectedRoute>
          }
        />

        <Route
          path="/todo"
          element={
            <ProtectedRoute>
              <TodoBoard />
            </ProtectedRoute>
          }
        />
        <Route
  path="/pet"
  element={<PetCompanion />}
/>


      </Routes>

    </Router>
  );
}

export default App;
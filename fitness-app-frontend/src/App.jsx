import React, { useContext, useEffect, useState } from "react";

import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from "react-router";

import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";

import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";

import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";

import { setCredentials } from "./store/authSlice";

import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetail from "./components/ActivityDetail";

const ActivitiesPage = () => {
  return (
    <Box sx={{ mt: 2 }}>
      <ActivityForm
        onActivitiesAdded={() => window.location.reload()}
      />

      <ActivityList />
    </Box>
  );
};

function App() {
  const { token, tokenData, login, logOut } =
    useContext(AuthContext);

  const dispatch = useDispatch();
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (token) {

      //added line for debugging
      console.log("Username:", tokenData?.preferred_username);
      console.log("User ID:", tokenData?.sub);

      dispatch(
        setCredentials({
          token,
          user: tokenData,
        })
      );

      setAuthReady(true);
    }
  }, [token, tokenData, dispatch]);

  return (
    <Router>
      {!token ? (
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background:
              "linear-gradient(135deg,#0f172a 0%,#1e3a8a 45%,#2563eb 100%)",
            p: 2,
          }}
        >
          <Box
            sx={{
              width: { xs: "100%", sm: 460 },
              bgcolor: "#fff",
              borderRadius: 5,
              p: 5,
              textAlign: "center",
              boxShadow:
                "0 20px 60px rgba(0,0,0,.25)",
            }}
          >
            <Box
              sx={{
                width: 100,
                height: 100,
                borderRadius: "50%",
                mx: "auto",
                mb: 3,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background:
                  "linear-gradient(135deg,#1976d2,#42a5f5)",
                boxShadow:
                  "0 10px 25px rgba(25,118,210,.35)",
              }}
            >
              <FitnessCenterIcon
                sx={{
                  color: "#fff",
                  fontSize: 55,
                }}
              />
            </Box>

            <Typography
              variant="h3"
              fontWeight="bold"
              color="primary"
              gutterBottom
            >
              AI Fitness Tracker
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mb: 4,
                lineHeight: 1.8,
              }}
            >
              Track your workouts, monitor your
              progress and receive AI-powered
              recommendations to improve your
              fitness journey.
            </Typography>

            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={<LoginIcon />}
              onClick={() => login()}
              sx={{
                py: 1.7,
                borderRadius: 10,
                fontSize: "1rem",
                fontWeight: "bold",
                textTransform: "none",
                background:
                  "linear-gradient(90deg,#1976d2,#42a5f5)",

                "&:hover": {
                  background:
                    "linear-gradient(90deg,#1565c0,#1e88e5)",
                  transform: "translateY(-2px)",
                  boxShadow: 8,
                },
              }}
            >
              Login with Keycloak
            </Button>

            <Typography
              sx={{
                mt: 4,
                color: "text.secondary",
                fontSize: ".9rem",
              }}
            >
              Secure Authentication powered by
              <b> Keycloak</b>
            </Typography>
          </Box>
        </Box>
      ) : (
        <Container
          maxWidth="lg"
          sx={{
            py: 4,
          }}
        >
          <AppBar
            position="static"
            elevation={4}
            sx={{
              borderRadius: 3,
              mb: 4,
              background:
                "linear-gradient(90deg,#1976d2,#42a5f5)",
            }}
          >
            <Toolbar>
              <FitnessCenterIcon sx={{ mr: 2 }} />

              <Typography
                variant="h5"
                fontWeight="bold"
                sx={{
                  flexGrow: 1,
                }}
              >
                AI Fitness Tracker
              </Typography>

              <Button
                color="inherit"
                variant="outlined"
                startIcon={<LogoutIcon />}
                onClick={logOut}
                sx={{
                  color: "#fff",
                  borderColor: "#fff",
                  textTransform: "none",
                  borderRadius: 3,

                  "&:hover": {
                    borderColor: "#fff",
                    backgroundColor:
                      "rgba(255,255,255,.15)",
                  },
                }}
              >
                Logout
              </Button>
            </Toolbar>
          </AppBar>

          <Routes>
            <Route
              path="/activities"
              element={<ActivitiesPage />}
            />

            <Route
              path="/activities/:id"
              element={<ActivityDetail />}
            />

            <Route
              path="/"
              element={
                token ? (
                  <Navigate
                    to="/activities"
                    replace
                  />
                ) : (
                  <div>
                    Welcome! Please Login.
                  </div>
                )
              }
            />
          </Routes>
        </Container>
      )}
    </Router>
  );
}

export default App;
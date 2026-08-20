import React, { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import AddCircleIcon from "@mui/icons-material/AddCircle";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";
import TimerIcon from "@mui/icons-material/Timer";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";

import { addActivity } from "../services/api";

const ActivityForm = ({ onActivityAdded }) => {
  const [activity, setActivity] = useState({
    type: "RUNNING",
    duration: "",
    caloriesBurned: "",
    additionalMetrics: {},
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addActivity(activity);

      onActivityAdded();

      setActivity({
        type: "RUNNING",
        duration: "",
        caloriesBurned: "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Card
      sx={{
        mb: 4,
        borderRadius: 4,
        boxShadow: "0 10px 25px rgba(0,0,0,.08)",
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Box
          display="flex"
          alignItems="center"
          gap={2}
          mb={3}
        >
          <FitnessCenterIcon
            color="primary"
            sx={{ fontSize: 36 }}
          />

          <Box>
            <Typography
              variant="h5"
              fontWeight="bold"
            >
              Add New Activity
            </Typography>

            <Typography
              color="text.secondary"
            >
              Record today's workout and let AI
              analyze your performance.
            </Typography>
          </Box>
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit}
        >
          <FormControl
            fullWidth
            sx={{ mb: 3 }}
          >
            <InputLabel>
              Activity Type
            </InputLabel>

            <Select
              label="Activity Type"
              value={activity.type}
              onChange={(e) =>
                setActivity({
                  ...activity,
                  type: e.target.value,
                })
              }
            >
              <MenuItem value="RUNNING">
                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                >
                  <DirectionsRunIcon
                    color="primary"
                  />
                  Running
                </Box>
              </MenuItem>

              <MenuItem value="WALKING">
                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                >
                  <DirectionsWalkIcon
                    color="success"
                  />
                  Walking
                </Box>
              </MenuItem>

              <MenuItem value="CYCLING">
                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                >
                  <DirectionsBikeIcon
                    color="secondary"
                  />
                  Cycling
                </Box>
              </MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Duration (Minutes)"
            type="number"
            sx={{ mb: 3 }}
            value={activity.duration}
            onChange={(e) =>
              setActivity({
                ...activity,
                duration: e.target.value,
              })
            }
            slotProps={{
              input: {
                startAdornment: (
                  <TimerIcon
                    color="action"
                    sx={{ mr: 1 }}
                  />
                ),
              },
            }}
          />

          <TextField
            fullWidth
            label="Calories Burned"
            type="number"
            sx={{ mb: 4 }}
            value={activity.caloriesBurned}
            onChange={(e) =>
              setActivity({
                ...activity,
                caloriesBurned:
                  e.target.value,
              })
            }
            slotProps={{
              input: {
                startAdornment: (
                  <LocalFireDepartmentIcon
                    color="error"
                    sx={{ mr: 1 }}
                  />
                ),
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            startIcon={<AddCircleIcon />}
            sx={{
              py: 1.6,
              borderRadius: 3,
              textTransform: "none",
              fontWeight: "bold",
              fontSize: "1rem",
              background:
                "linear-gradient(90deg,#1976d2,#42a5f5)",

              "&:hover": {
                background:
                  "linear-gradient(90deg,#1565c0,#1e88e5)",
                transform:
                  "translateY(-2px)",
                boxShadow: 8,
              },
            }}
          >
            Add Activity
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ActivityForm;
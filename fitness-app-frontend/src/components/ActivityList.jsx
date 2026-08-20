import React, { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Typography,
} from "@mui/material";

import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import DirectionsWalkIcon from "@mui/icons-material/DirectionsWalk";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import TimerIcon from "@mui/icons-material/Timer";
import HistoryIcon from "@mui/icons-material/History";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import { useNavigate } from "react-router";
import { getActivities } from "../services/api";

const ActivityList = () => {
  const [activities, setActivities] = useState([]);

  const navigate = useNavigate();

  const fetchActivities = async () => {
    try {
      const response = await getActivities();
      setActivities(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  const getActivityIcon = (type) => {
    switch (type) {
      case "RUNNING":
        return <DirectionsRunIcon color="primary" />;

      case "WALKING":
        return <DirectionsWalkIcon color="success" />;

      case "CYCLING":
        return <DirectionsBikeIcon color="secondary" />;

      default:
        return <DirectionsRunIcon color="primary" />;
    }
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Box
        display="flex"
        alignItems="center"
        gap={2}
        mb={3}
      >
        <HistoryIcon
          color="primary"
          sx={{ fontSize: 34 }}
        />

        <Typography
          variant="h5"
          fontWeight="bold"
        >
          Recent Activities
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {activities.map((activity) => (
          <Grid
            key={activity.id}
            size={{ xs: 12, sm: 6, md: 4 }}
          >
            <Card
              onClick={() =>
                navigate(`/activities/${activity.id}`)
              }
              sx={{
                cursor: "pointer",
                borderRadius: 4,
                height: "100%",
                transition: "all .3s ease",
                boxShadow:
                  "0 8px 20px rgba(0,0,0,.08)",

                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow:
                    "0 18px 35px rgba(25,118,210,.20)",
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={3}
                >
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={1}
                  >
                    {getActivityIcon(activity.type)}

                    <Typography
                      variant="h6"
                      fontWeight="bold"
                    >
                      {activity.type}
                    </Typography>
                  </Box>

                  <ArrowForwardIosIcon
                    fontSize="small"
                    color="action"
                  />
                </Box>

                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  mb={2}
                >
                  <TimerIcon
                    color="action"
                    fontSize="small"
                  />

                  <Typography>
                    {activity.duration} Minutes
                  </Typography>
                </Box>

                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  mb={3}
                >
                  <LocalFireDepartmentIcon
                    color="error"
                    fontSize="small"
                  />

                  <Typography>
                    {activity.caloriesBurned} Calories
                  </Typography>
                </Box>

                <Chip
                  label="View AI Report"
                  color="primary"
                  variant="outlined"
                  sx={{
                    borderRadius: 2,
                    fontWeight: "bold",
                  }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ActivityList;
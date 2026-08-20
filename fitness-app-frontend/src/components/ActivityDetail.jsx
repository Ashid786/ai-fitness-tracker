import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getActivityDetail } from "../services/api";

import {
  Box,
  Card,
  CardContent,
  Divider,
  Typography,
} from "@mui/material";

import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import TimerIcon from "@mui/icons-material/Timer";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PsychologyIcon from "@mui/icons-material/Psychology";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";

const ActivityDetail = () => {
  const { id } = useParams();

  const [activity, setActivity] = useState(null);
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    const fetchActivityDetail = async () => {
      try {
        const response = await getActivityDetail(id);

        setActivity(response.data);
        setRecommendation(response.data.recommendation);
      } catch (error) {
        console.error(error);
      }
    };

    fetchActivityDetail();
  }, [id]);

  if (!activity) {
    return (
      <Typography
        align="center"
        sx={{ mt: 5 }}
      >
        Loading...
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: 900,
        mx: "auto",
        py: 4,
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        color="primary"
        gutterBottom
      >
        Activity Report
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 4 }}
      >
        Detailed workout information and AI-powered recommendations.
      </Typography>

      <Card
        sx={{
          mb: 4,
          borderRadius: 4,
          boxShadow:
            "0 10px 25px rgba(0,0,0,.08)",
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h5"
            fontWeight="bold"
            gutterBottom
          >
            Activity Details
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Box
            display="flex"
            alignItems="center"
            gap={2}
            mb={2}
          >
            <DirectionsRunIcon color="primary" />
            <Typography>
              <strong>Activity:</strong>{" "}
              {activity.type}
            </Typography>
          </Box>

          <Box
            display="flex"
            alignItems="center"
            gap={2}
            mb={2}
          >
            <TimerIcon color="action" />
            <Typography>
              <strong>Duration:</strong>{" "}
              {activity.duration} Minutes
            </Typography>
          </Box>

          <Box
            display="flex"
            alignItems="center"
            gap={2}
            mb={2}
          >
            <LocalFireDepartmentIcon color="error" />
            <Typography>
              <strong>Calories Burned:</strong>{" "}
              {activity.caloriesBurned}
            </Typography>
          </Box>

          <Box
            display="flex"
            alignItems="center"
            gap={2}
          >
            <CalendarMonthIcon color="success" />
            <Typography>
              <strong>Date:</strong>{" "}
              {new Date(
                activity.createdAt
              ).toLocaleString()}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {recommendation && (
        <Card
          sx={{
            borderRadius: 4,
            boxShadow:
              "0 10px 25px rgba(0,0,0,.08)",
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Box
              display="flex"
              alignItems="center"
              gap={2}
              mb={3}
            >
              <PsychologyIcon
                color="primary"
                sx={{ fontSize: 35 }}
              />

              <Typography
                variant="h5"
                fontWeight="bold"
              >
                AI Recommendation
              </Typography>
            </Box>

            <Divider sx={{ mb: 3 }} />

            <Box
              display="flex"
              alignItems="center"
              gap={1}
              mb={2}
            >
              <TrendingUpIcon color="primary" />

              <Typography
                variant="h6"
                fontWeight="bold"
              >
                Analysis
              </Typography>
            </Box>

            <Typography paragraph>
              {activity.recommendation}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Box
              display="flex"
              alignItems="center"
              gap={1}
              mb={2}
            >
              <TrendingUpIcon color="success" />

              <Typography
                variant="h6"
                fontWeight="bold"
              >
                Improvements
              </Typography>
            </Box>

            {activity?.improvements?.map(
              (improvement, index) => (
                <Typography
                  key={index}
                  sx={{ mb: 1 }}
                >
                  • {improvement}
                </Typography>
              )
            )}

            <Divider sx={{ my: 3 }} />

            <Box
              display="flex"
              alignItems="center"
              gap={1}
              mb={2}
            >
              <TipsAndUpdatesIcon color="warning" />

              <Typography
                variant="h6"
                fontWeight="bold"
              >
                Suggestions
              </Typography>
            </Box>

            {activity?.suggestions?.map(
              (suggestion, index) => (
                <Typography
                  key={index}
                  sx={{ mb: 1 }}
                >
                  • {suggestion}
                </Typography>
              )
            )}

            <Divider sx={{ my: 3 }} />

            <Box
              display="flex"
              alignItems="center"
              gap={1}
              mb={2}
            >
              <HealthAndSafetyIcon color="error" />

              <Typography
                variant="h6"
                fontWeight="bold"
              >
                Safety Guidelines
              </Typography>
            </Box>

            {activity?.safety?.map(
              (safety, index) => (
                <Typography
                  key={index}
                  sx={{ mb: 1 }}
                >
                  • {safety}
                </Typography>
              )
            )}
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default ActivityDetail;
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  IconButton,
  MenuItem,
  Select,
  Grid,
  LinearProgress,
  Tooltip,
  useTheme,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Schedule as ScheduleIcon,
  Label as LabelIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  PlayCircle as InProgressIcon,
  Task as TaskIcon,
  AccessTime as AccessTimeIcon,
} from "@mui/icons-material";

const TaskList = ({ tasks, onEdit, onDelete, onStatusChange, loading }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "in-progress":
        return "warning";
      case "pending":
        return "info";
      default:
        return "primary";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircleIcon />;
      case "in-progress":
        return <InProgressIcon />;
      case "pending":
        return <PendingIcon />;
      default:
        return <PendingIcon />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "error";
      case "medium":
        return "warning";
      case "low":
        return "success";
      default:
        return "primary";
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "No due date";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return (
      new Date(dueDate) < new Date() &&
      new Date(dueDate).toDateString() !== new Date().toDateString()
    );
  };

  if (loading) {
    return (
      <Box sx={{ width: "100%", mt: 2 }}>
        <LinearProgress sx={{ borderRadius: 1 }} />
      </Box>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <Card
        sx={{
          textAlign: "center",
          p: 6,
          background: isDark
            ? "linear-gradient(145deg, rgba(30, 41, 59, 0.5) 0%, rgba(15, 23, 42, 0.5) 100%)"
            : "linear-gradient(145deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.9) 100%)",
          border: isDark
            ? "1px solid rgba(255, 255, 255, 0.08)"
            : "1px solid rgba(0, 0, 0, 0.06)",
          boxShadow: isDark
            ? "0 10px 30px rgba(0, 0, 0, 0.2)"
            : "0 10px 30px rgba(0, 0, 0, 0.05)",
        }}
      >
        <Box
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: isDark
              ? "rgba(99, 102, 241, 0.1)"
              : "rgba(99, 102, 241, 0.05)",
            borderRadius: "50%",
            width: 80,
            height: 80,
            mb: 3,
          }}
        >
          <TaskIcon
            sx={{
              fontSize: 48,
              color: isDark ? "#818cf8" : "#6366f1",
            }}
          />
        </Box>
        <Typography
          variant="h6"
          sx={{
            color: isDark ? "#f1f5f9" : "#1e293b",
            fontWeight: 600,
            mb: 1,
          }}
        >
          No tasks found
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: isDark ? "#94a3b8" : "#64748b",
            maxWidth: 400,
            mx: "auto",
          }}
        >
          {typeof onEdit === "function"
            ? "Create your first task to get started!"
            : "No tasks match your current filters. Try adjusting your search or filters."}
        </Typography>
      </Card>
    );
  }

  return (
    <Box sx={{ space: 3 }}>
      {tasks.map((task) => (
        <Card
          key={task._id}
          sx={{
            mb: 2,
            border: isDark
              ? "1px solid rgba(255, 255, 255, 0.08)"
              : "1px solid rgba(0, 0, 0, 0.06)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            background: isDark
              ? "linear-gradient(145deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.8) 100%)"
              : "linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)",
            backdropFilter: "blur(10px)",
            position: "relative",
            overflow: "hidden",
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: isDark
                ? "0 25px 50px rgba(0, 0, 0, 0.3)"
                : "0 25px 50px rgba(0, 0, 0, 0.1)",
              "&::before": {
                opacity: 0.1,
              },
            },
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: (() => {
                if (task.status === "completed")
                  return "linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(52, 211, 153, 0.05) 100%)";
                if (task.priority === "high")
                  return isDark
                    ? "linear-gradient(135deg, rgba(239, 68, 68, 0.05) 0%, rgba(248, 113, 113, 0.05) 100%)"
                    : "linear-gradient(135deg, rgba(239, 68, 68, 0.05) 0%, rgba(220, 38, 38, 0.05) 100%)";
                if (task.priority === "medium")
                  return isDark
                    ? "linear-gradient(135deg, rgba(245, 158, 11, 0.05) 0%, rgba(251, 191, 36, 0.05) 100%)"
                    : "linear-gradient(135deg, rgba(245, 158, 11, 0.05) 0%, rgba(217, 119, 6, 0.05) 100%)";
                return isDark
                  ? "linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(96, 165, 250, 0.05) 100%)"
                  : "linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(37, 99, 235, 0.05) 100%)";
              })(),
              opacity: 0.05,
              transition: "opacity 0.3s ease",
              zIndex: 0,
            },
          }}
        >
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={8}>
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                  <Box sx={{ mt: 0.5 }}>{getStatusIcon(task.status)}</Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="h6"
                      component="h3"
                      gutterBottom
                      sx={{
                        fontWeight: 600,
                        color: isDark ? "#f1f5f9" : "#1e293b",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {task.title}
                    </Typography>

                    {task.description && (
                      <Typography
                        variant="body2"
                        sx={{
                          mb: 2,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          color: isDark ? "#94a3b8" : "#64748b",
                        }}
                      >
                        {task.description}
                      </Typography>
                    )}

                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                        alignItems: "center",
                      }}
                    >
                      <Chip
                        icon={getStatusIcon(task.status)}
                        label={task.status.replace("-", " ")}
                        color={getStatusColor(task.status)}
                        size="small"
                        sx={{
                          border: "1.5px solid",
                          borderColor: "transparent",
                        }}
                      />

                      <Chip
                        label={`${task.priority} priority`}
                        color={getPriorityColor(task.priority)}
                        size="small"
                      />

                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                      >
                        <AccessTimeIcon
                          fontSize="small"
                          sx={{
                            color: isDark
                              ? isOverdue(task.dueDate)
                                ? "#ef4444"
                                : "#94a3b8"
                              : isOverdue(task.dueDate)
                              ? "#ef4444"
                              : "#64748b",
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: isOverdue(task.dueDate)
                              ? "#ef4444"
                              : isDark
                              ? "#94a3b8"
                              : "#64748b",
                            fontWeight: isOverdue(task.dueDate) ? 600 : 400,
                          }}
                        >
                          {formatDate(task.dueDate)}
                        </Typography>
                      </Box>

                      {task.tags && task.tags.length > 0 && (
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                          }}
                        >
                          <LabelIcon
                            fontSize="small"
                            sx={{
                              color: isDark ? "#94a3b8" : "#64748b",
                            }}
                          />
                          <Box
                            sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}
                          >
                            {task.tags.slice(0, 3).map((tag, index) => (
                              <Chip
                                key={index}
                                label={tag}
                                size="small"
                                variant="outlined"
                                sx={{
                                  borderColor: isDark
                                    ? "rgba(129, 140, 248, 0.3)"
                                    : "rgba(99, 102, 241, 0.3)",
                                  color: isDark ? "#a5b4fc" : "#6366f1",
                                  background: isDark
                                    ? "rgba(129, 140, 248, 0.1)"
                                    : "rgba(99, 102, 241, 0.05)",
                                }}
                              />
                            ))}
                            {task.tags.length > 3 && (
                              <Chip
                                label={`+${task.tags.length - 3}`}
                                size="small"
                                variant="outlined"
                              />
                            )}
                          </Box>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </Box>
              </Grid>

              <Grid item xs={12} md={4}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: 1,
                  }}
                >
                  <Select
                    value={task.status}
                    onChange={(e) => onStatusChange(task._id, e.target.value)}
                    size="small"
                    sx={{
                      minWidth: 120,
                      background: isDark
                        ? "rgba(255, 255, 255, 0.05)"
                        : "#f8fafc",
                      borderRadius: 2,
                    }}
                  >
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="in-progress">In Progress</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                  </Select>

                  <Tooltip title="Edit task">
                    <IconButton
                      onClick={() => onEdit(task)}
                      sx={{
                        background:
                          "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                        color: "white",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                          transform: "scale(1.1)",
                        },
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Delete task">
                    <IconButton
                      onClick={() => onDelete(task._id)}
                      sx={{
                        background:
                          "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                        color: "white",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                          transform: "scale(1.1)",
                        },
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default TaskList;

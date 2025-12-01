import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  Pagination,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Chip,
  useTheme,
} from "@mui/material";
import {
  Add as AddIcon,
  Task as TaskIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  PlayCircle as InProgressIcon,
  Refresh as RefreshIcon,
  WifiOff as WifiOffIcon,
  ArrowForward as ArrowForwardIcon,
} from "@mui/icons-material";
import { useTasks } from "../hooks/useTasks";
import { useSnackbarContext } from "../context/SnackbarContext";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskFilters from "../components/TaskFilters";

const Dashboard = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);

  const {
    tasks,
    loading,
    error,
    filters,
    pagination,
    isConnected,
    updateFilters,
    updatePagination,
    createTask,
    updateTask,
    deleteTask,
    fetchTasks,
    clearError,
    retryConnection,
  } = useTasks();

  const { showToast } = useSnackbarContext();

  // Filter tasks based on active filter
  const filteredTasks = activeFilter
    ? tasks.filter((task) => task.status === activeFilter)
    : tasks;

  // Calculate task statistics
  const taskStats = {
    total: tasks.length,
    completed: tasks.filter((task) => task.status === "completed").length,
    inProgress: tasks.filter((task) => task.status === "in-progress").length,
    pending: tasks.filter((task) => task.status === "pending").length,
  };

  const handleStatClick = (status) => {
    if (activeFilter === status) {
      // If already active, clear filter
      setActiveFilter(null);
      updateFilters({
        ...filters,
        status: undefined,
      });
    } else {
      // Set active filter
      setActiveFilter(status);
      updateFilters({
        ...filters,
        status: status,
      });
    }
    // Reset to first page
    updatePagination({ page: 1 });
  };

  const handleFilterChange = (key, value) => {
    updateFilters({
      ...filters,
      [key]: value || undefined,
    });
    // Clear active filter if status filter changes manually
    if (key === "status") {
      setActiveFilter(value || null);
    }
  };

  const handleSearch = (searchTerm) => {
    updateFilters({
      ...filters,
      search: searchTerm || undefined,
    });
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTask(taskId, { status: newStatus });
      showToast("Task status updated successfully!", "success");
    } catch (err) {
      showToast(err.message || "Failed to update task status", "error");
    }
  };

  const handleFormSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
        showToast("Task updated successfully!", "success");
      } else {
        await createTask(formData);
        showToast("Task created successfully!", "success");
      }
      setShowForm(false);
      setEditingTask(null);
    } catch (err) {
      showToast(err.message || "Failed to save task", "error");
      throw err;
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDelete = async (taskId) => {
    // Use MUI dialog instead of browser confirm
    showToast("Delete functionality would open a confirmation dialog", "info");
    // For now, keep the browser confirm but in production use MUI Dialog
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteTask(taskId);
        showToast("Task deleted successfully!", "success");
      } catch (err) {
        showToast(err.message || "Failed to delete task", "error");
      }
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handlePageChange = (event, value) => {
    updatePagination({ page: value });
  };

  const handleRetry = async () => {
    await retryConnection();
  };

  const StatCard = ({ title, value, icon, color, status, isActive }) => (
    <Card
      onClick={() => handleStatClick(status)}
      sx={{
        background: isActive
          ? `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`
          : isDark
          ? "linear-gradient(145deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.8) 100%)"
          : "linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)",
        color: isActive ? "white" : isDark ? "#f1f5f9" : "#1e293b",
        borderRadius: 3,
        height: "100%",
        cursor: "pointer",
        transition: "all 0.3s ease",
        position: "relative",
        overflow: "hidden",
        border: isActive
          ? "none"
          : isDark
          ? "1px solid rgba(255, 255, 255, 0.08)"
          : "1px solid rgba(0, 0, 0, 0.06)",
        boxShadow: isActive
          ? `0 15px 35px ${color}40`
          : isDark
          ? "0 10px 30px rgba(0, 0, 0, 0.2)"
          : "0 10px 30px rgba(0, 0, 0, 0.06)",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: isActive
            ? `0 20px 45px ${color}60`
            : isDark
            ? "0 20px 45px rgba(0, 0, 0, 0.3)"
            : "0 20px 45px rgba(0, 0, 0, 0.12)",
          borderColor: isActive
            ? "transparent"
            : isDark
            ? "rgba(129, 140, 248, 0.2)"
            : "rgba(99, 102, 241, 0.2)",
        },
        "&:active": {
          transform: "translateY(-2px)",
        },
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: isActive ? "4px" : "0",
          background: "linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)",
          transition: "height 0.3s ease",
        },
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography variant="h4" component="div" fontWeight="bold">
              {value}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                opacity: isActive ? 0.9 : isDark ? 0.7 : 0.6,
                mt: 0.5,
                fontWeight: isActive ? 600 : 500,
              }}
            >
              {title}
            </Typography>
          </Box>
          <Box
            sx={{
              opacity: isActive ? 1 : isDark ? 0.8 : 0.7,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            {React.cloneElement(icon, {
              sx: {
                fontSize: 40,
                color: isActive ? "white" : isDark ? "#94a3b8" : "#64748b",
              },
            })}
            {isActive && <ArrowForwardIcon sx={{ fontSize: 18 }} />}
          </Box>
        </Box>
        {isActive && (
          <Box
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              background: "rgba(255, 255, 255, 0.2)",
              borderRadius: "50%",
              width: 24,
              height: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: "bold" }}>
              ✓
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: isDark
          ? "#0f172a" // Solid dark background
          : "#f8fafc", // Solid light background
        pt: 2,
        pb: 6,
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "300px",
          background: isDark
            ? "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.05) 100%)"
            : "linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.03) 100%)",
          zIndex: 0,
        },
      }}
    >
      <Container maxWidth="xl">
        {/* Header Section */}
        <Box sx={{ mb: 4, textAlign: "center" }}>
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{
              color: isDark ? "#f1f5f9" : "#1e293b",
              fontWeight: 700,
              textShadow: isDark
                ? "0 4px 8px rgba(0,0,0,0.3)"
                : "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            Task Management
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: isDark ? "#94a3b8" : "#64748b",
              fontWeight: 400,
              mb: 2,
            }}
          >
            Manage your tasks efficiently and effectively
          </Typography>

          {/* Connection Status */}
          <Box sx={{ mt: 2 }}>
            <Chip
              icon={isConnected ? <CheckCircleIcon /> : <WifiOffIcon />}
              label={
                isConnected ? "Connected to Server" : "Server Disconnected"
              }
              color={isConnected ? "success" : "error"}
              variant="filled"
              sx={{
                color: "white",
                fontWeight: 600,
                background: isConnected
                  ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                  : "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
              }}
            />
          </Box>

          {/* Active Filter Indicator */}
          {activeFilter && (
            <Box sx={{ mt: 2 }}>
              <Chip
                label={`Showing ${activeFilter} tasks only`}
                color="primary"
                onDelete={() => handleStatClick(activeFilter)}
                sx={{
                  fontWeight: 600,
                  background:
                    "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  color: "white",
                }}
              />
            </Box>
          )}
        </Box>

        {/* Main Content Card */}
        <Card
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: isDark
              ? "0 20px 60px rgba(0,0,0,0.4)"
              : "0 20px 60px rgba(0,0,0,0.1)",
            background: isDark
              ? "linear-gradient(145deg, #1e293b 0%, #0f172a 100%)"
              : "linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)",
            border: isDark
              ? "1px solid rgba(255, 255, 255, 0.08)"
              : "1px solid rgba(0, 0, 0, 0.06)",
          }}
        >
          <CardContent sx={{ p: 0 }}>
            {/* Stats Section */}
            <Box sx={{ p: 4 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="Total Tasks"
                    value={taskStats.total}
                    icon={<TaskIcon sx={{ fontSize: 40 }} />}
                    color={isDark ? "#475569" : "#94a3b8"}
                    status={null}
                    isActive={activeFilter === null}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="Completed"
                    value={taskStats.completed}
                    icon={<CheckCircleIcon sx={{ fontSize: 40 }} />}
                    color="#10b981"
                    status="completed"
                    isActive={activeFilter === "completed"}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="In Progress"
                    value={taskStats.inProgress}
                    icon={<InProgressIcon sx={{ fontSize: 40 }} />}
                    color="#f59e0b"
                    status="in-progress"
                    isActive={activeFilter === "in-progress"}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="Pending"
                    value={taskStats.pending}
                    icon={<PendingIcon sx={{ fontSize: 40 }} />}
                    color="#3b82f6"
                    status="pending"
                    isActive={activeFilter === "pending"}
                  />
                </Grid>
              </Grid>
            </Box>

            {/* Content Section */}
            <Box sx={{ p: 4, pt: 0 }}>
              {/* Error Alert */}
              {error && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                    borderRadius: 2,
                    background: isDark
                      ? "rgba(239, 68, 68, 0.1)"
                      : "rgba(239, 68, 68, 0.05)",
                    border: isDark
                      ? "1px solid rgba(239, 68, 68, 0.3)"
                      : "1px solid rgba(239, 68, 68, 0.2)",
                  }}
                  action={
                    <Button
                      color="inherit"
                      size="small"
                      onClick={handleRetry}
                      startIcon={<RefreshIcon />}
                    >
                      RETRY
                    </Button>
                  }
                >
                  <Typography variant="body1" fontWeight="bold">
                    {error}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                    Make sure your backend server is running on
                    http://localhost:5000
                  </Typography>
                </Alert>
              )}

              {/* Filters and Actions */}
              <Box sx={{ mb: 4 }}>
                <TaskFilters
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onSearch={handleSearch}
                />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                  }}
                >
                  <Typography variant="body1" color="text.secondary">
                    Showing {filteredTasks.length} of {pagination.totalTasks}{" "}
                    tasks
                    {activeFilter && ` (${activeFilter} only)`}
                  </Typography>

                  <Button
                    onClick={() => setShowForm(true)}
                    startIcon={<AddIcon />}
                    disabled={!isConnected}
                    sx={{
                      background:
                        "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                      color: "white",
                      borderRadius: 3,
                      px: 4,
                      py: 1.5,
                      fontWeight: 600,
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
                        boxShadow: "0 8px 25px rgba(99, 102, 241, 0.4)",
                      },
                      "&:disabled": {
                        background: isDark ? "#475569" : "#cbd5e1",
                        color: isDark ? "#94a3b8" : "#64748b",
                      },
                    }}
                  >
                    Add New Task
                  </Button>
                </Box>
              </Box>

              {/* Task List */}
              <TaskList
                tasks={filteredTasks}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
                loading={loading}
              />

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                  <Pagination
                    count={pagination.totalPages}
                    page={pagination.page}
                    onChange={handlePageChange}
                    color="primary"
                    size="large"
                    sx={{
                      "& .MuiPaginationItem-root": {
                        borderRadius: 2,
                        fontWeight: 600,
                        "&.Mui-selected": {
                          background:
                            "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                          color: "white",
                        },
                      },
                    }}
                  />
                </Box>
              )}
            </Box>
          </CardContent>
        </Card>

        {/* Task Form Modal */}
        <TaskForm
          open={showForm}
          task={editingTask}
          onSubmit={handleFormSubmit}
          onClose={handleCloseForm}
          loading={formLoading}
        />
      </Container>
    </Box>
  );
};

export default Dashboard;

import React from "react";
import {
  Card,
  Grid,
  TextField,
  MenuItem,
  Box,
  IconButton,
  InputAdornment,
  useTheme,
  Typography,
} from "@mui/material";
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  Clear as ClearIcon,
  FilterAlt as FilterAltIcon,
  Sort as SortIcon,
  Schedule as ScheduleIcon,
  TrendingDown as TrendingDownIcon,
  TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";

const TaskFilters = ({ filters, onFilterChange, onSearch }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const handleFilterChange = (key) => (event) => {
    onFilterChange(key, event.target.value || undefined);
  };

  const handleSearchChange = (event) => {
    onSearch(event.target.value);
  };

  const clearSearch = () => {
    onSearch("");
  };

  return (
    <Card
      sx={{
        p: 3,
        mb: 3,
        borderRadius: 3,
        background: isDark
          ? "rgba(30, 41, 59, 0.7)"
          : "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(10px)",
        border: isDark
          ? "1px solid rgba(255, 255, 255, 0.1)"
          : "1px solid rgba(0, 0, 0, 0.08)",
        "&:hover": {
          boxShadow: isDark
            ? "0 20px 60px rgba(0, 0, 0, 0.3)"
            : "0 20px 60px rgba(0, 0, 0, 0.1)",
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <FilterAltIcon
          sx={{
            mr: 1.5,
            color: isDark ? "#818cf8" : "#6366f1",
            fontSize: "24px",
          }}
        />
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <FilterIcon sx={{ color: isDark ? "#94a3b8" : "#64748b" }} />
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                color: isDark ? "#f1f5f9" : "#1e293b",
              }}
            >
              Filters & Search
            </Typography>
          </Box>
          <Typography
            variant="caption"
            sx={{
              color: isDark ? "#94a3b8" : "#64748b",
              ml: 4,
            }}
          >
            Refine your task list
          </Typography>
        </Box>
        <IconButton
          sx={{
            color: isDark ? "#94a3b8" : "#64748b",
            background: isDark
              ? "rgba(255, 255, 255, 0.05)"
              : "rgba(0, 0, 0, 0.03)",
            "&:hover": {
              background: isDark
                ? "rgba(129, 140, 248, 0.1)"
                : "rgba(99, 102, 241, 0.08)",
              color: isDark ? "#818cf8" : "#6366f1",
            },
          }}
        >
          <SortIcon />
        </IconButton>
      </Box>

      <Grid container spacing={3} alignItems="center">
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth
            placeholder="Search tasks by title, description, or tags..."
            value={filters.search || ""}
            onChange={handleSearchChange}
            size="medium"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: isDark ? "#94a3b8" : "#64748b" }} />
                </InputAdornment>
              ),
              endAdornment: filters.search && (
                <InputAdornment position="end">
                  <IconButton
                    onClick={clearSearch}
                    size="small"
                    sx={{ color: isDark ? "#94a3b8" : "#64748b" }}
                  >
                    <ClearIcon />
                  </IconButton>
                </InputAdornment>
              ),
              sx: {
                borderRadius: 2,
                background: isDark ? "rgba(255, 255, 255, 0.05)" : "#ffffff",
                "& .MuiInputBase-input": {
                  color: isDark ? "#f1f5f9" : "#1e293b",
                },
              },
            }}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <TextField
            fullWidth
            select
            label={
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <ScheduleIcon fontSize="small" />
                <span>Status</span>
              </Box>
            }
            value={filters.status || ""}
            onChange={handleFilterChange("status")}
            size="medium"
            InputProps={{
              sx: {
                borderRadius: 2,
                background: isDark ? "rgba(255, 255, 255, 0.05)" : "#ffffff",
                "& .MuiSelect-select": {
                  color: isDark ? "#f1f5f9" : "#1e293b",
                },
              },
            }}
          >
            <MenuItem value="">All Status</MenuItem>
            <MenuItem value="pending">🟡 Pending</MenuItem>
            <MenuItem value="in-progress">🔵 In Progress</MenuItem>
            <MenuItem value="completed">🟢 Completed</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <TextField
            fullWidth
            select
            label="Priority"
            value={filters.priority || ""}
            onChange={handleFilterChange("priority")}
            size="medium"
            InputProps={{
              sx: {
                borderRadius: 2,
                background: isDark ? "rgba(255, 255, 255, 0.05)" : "#ffffff",
                "& .MuiSelect-select": {
                  color: isDark ? "#f1f5f9" : "#1e293b",
                },
              },
            }}
          >
            <MenuItem value="">All Priority</MenuItem>
            <MenuItem value="low">🟢 Low</MenuItem>
            <MenuItem value="medium">🟡 Medium</MenuItem>
            <MenuItem value="high">🔴 High</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <TextField
            fullWidth
            select
            label="Sort By"
            value={filters.sortBy || "createdAt"}
            onChange={handleFilterChange("sortBy")}
            size="medium"
            InputProps={{
              sx: {
                borderRadius: 2,
                background: isDark ? "rgba(255, 255, 255, 0.05)" : "#ffffff",
                "& .MuiSelect-select": {
                  color: isDark ? "#f1f5f9" : "#1e293b",
                },
              },
            }}
          >
            <MenuItem value="createdAt">Created Date</MenuItem>
            <MenuItem value="dueDate">Due Date</MenuItem>
            <MenuItem value="title">Title</MenuItem>
            <MenuItem value="priority">Priority</MenuItem>
          </TextField>
        </Grid>

        <Grid item xs={12} sm={6} md={2}>
          <TextField
            fullWidth
            select
            label="Order"
            value={filters.sortOrder || "desc"}
            onChange={handleFilterChange("sortOrder")}
            size="medium"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {filters.sortOrder === "asc" ? (
                    <TrendingUpIcon
                      fontSize="small"
                      sx={{ color: isDark ? "#94a3b8" : "#64748b" }}
                    />
                  ) : (
                    <TrendingDownIcon
                      fontSize="small"
                      sx={{ color: isDark ? "#94a3b8" : "#64748b" }}
                    />
                  )}
                </InputAdornment>
              ),
              sx: {
                borderRadius: 2,
                pl: 1,
                background: isDark ? "rgba(255, 255, 255, 0.05)" : "#ffffff",
                "& .MuiSelect-select": {
                  color: isDark ? "#f1f5f9" : "#1e293b",
                },
              },
            }}
          >
            <MenuItem value="desc">Descending</MenuItem>
            <MenuItem value="asc">Ascending</MenuItem>
          </TextField>
        </Grid>
      </Grid>
    </Card>
  );
};

export default TaskFilters;

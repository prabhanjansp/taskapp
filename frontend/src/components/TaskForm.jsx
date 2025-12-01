import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
  Grid,
  FormControl,
  InputLabel,
  Select,
  Chip,
  Box,
  Typography,
  CircularProgress,
  IconButton,
  Stack,
  useTheme,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Schedule as ScheduleIcon,
  Label as LabelIcon,
  Close as CloseIcon,
  CheckCircle as CheckCircleIcon,
  PriorityHigh as PriorityHighIcon,
  LowPriority as LowPriorityIcon,
  RemoveCircle as RemoveCircleIcon,
} from '@mui/icons-material';

const TaskForm = ({ open, task, onSubmit, onClose, loading }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    dueDate: '',
    tags: []
  });
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
        tags: task.tags || []
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
        dueDate: '',
        tags: []
      });
    }
    setErrors({});
    setTagInput('');
  }, [task, open]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (formData.description && formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleTagInputKeyPress = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const submitData = {
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
    };

    if (!submitData.dueDate) {
      delete submitData.dueDate;
    }

    try {
      await onSubmit(submitData);
    } catch (error) {
      // Error handling is done in the parent component
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return <PriorityHighIcon fontSize="small" sx={{ color: isDark ? '#fca5a5' : '#ef4444' }} />;
      case 'medium': return <CheckCircleIcon fontSize="small" sx={{ color: isDark ? '#fbbf24' : '#f59e0b' }} />;
      case 'low': return <LowPriorityIcon fontSize="small" sx={{ color: isDark ? '#86efac' : '#10b981' }} />;
      default: return <CheckCircleIcon fontSize="small" />;
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'visible',
          background: isDark
            ? 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)'
            : 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
          border: isDark
            ? '1px solid rgba(255, 255, 255, 0.1)'
            : '1px solid rgba(0, 0, 0, 0.06)',
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {task ? (
              <>
                <EditIcon sx={{ color: isDark ? '#818cf8' : '#6366f1' }} />
                <Typography variant="h6" component="span" sx={{ color: isDark ? '#f1f5f9' : '#1e293b' }}>
                  Edit Task
                </Typography>
              </>
            ) : (
              <>
                <AddIcon sx={{ color: isDark ? '#818cf8' : '#6366f1' }} />
                <Typography variant="h6" component="span" sx={{ color: isDark ? '#f1f5f9' : '#1e293b' }}>
                  Create New Task
                </Typography>
              </>
            )}
          </Box>
          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              color: isDark ? '#94a3b8' : '#64748b',
              '&:hover': {
                color: '#ef4444',
                background: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)',
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Task Title"
                value={formData.title}
                onChange={handleChange('title')}
                error={!!errors.title}
                helperText={errors.title}
                required
                disabled={loading}
                size="medium"
                InputProps={{
                  sx: { 
                    borderRadius: 2,
                    background: isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                    color: isDark ? '#f1f5f9' : '#1e293b',
                  }
                }}
                InputLabelProps={{
                  sx: { color: isDark ? '#94a3b8' : '#64748b' }
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Description"
                value={formData.description}
                onChange={handleChange('description')}
                error={!!errors.description}
                helperText={errors.description || `${formData.description.length}/500 characters`}
                disabled={loading}
                size="medium"
                InputProps={{
                  sx: { 
                    borderRadius: 2,
                    background: isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                    color: isDark ? '#f1f5f9' : '#1e293b',
                  }
                }}
                InputLabelProps={{
                  sx: { color: isDark ? '#94a3b8' : '#64748b' }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <FormControl fullWidth size="medium">
                <InputLabel sx={{ color: isDark ? '#94a3b8' : '#64748b' }}>Status</InputLabel>
                <Select
                  value={formData.status}
                  onChange={handleChange('status')}
                  label="Status"
                  disabled={loading}
                  sx={{
                    '& .MuiSelect-select': {
                      color: isDark ? '#f1f5f9' : '#1e293b',
                    },
                    background: isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                    borderRadius: 2,
                  }}
                >
                  <MenuItem value="pending">🟡 Pending</MenuItem>
                  <MenuItem value="in-progress">🔵 In Progress</MenuItem>
                  <MenuItem value="completed">🟢 Completed</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <FormControl fullWidth size="medium">
                <InputLabel sx={{ color: isDark ? '#94a3b8' : '#64748b' }}>Priority</InputLabel>
                <Select
                  value={formData.priority}
                  onChange={handleChange('priority')}
                  label="Priority"
                  disabled={loading}
                  sx={{
                    '& .MuiSelect-select': {
                      color: isDark ? '#f1f5f9' : '#1e293b',
                    },
                    background: isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                    borderRadius: 2,
                  }}
                >
                  <MenuItem value="low">
                    <Stack direction="row" alignItems="center" spacing={1}>
                      {getPriorityIcon('low')}
                      <span style={{ color: isDark ? '#f1f5f9' : '#1e293b' }}>Low</span>
                    </Stack>
                  </MenuItem>
                  <MenuItem value="medium">
                    <Stack direction="row" alignItems="center" spacing={1}>
                      {getPriorityIcon('medium')}
                      <span style={{ color: isDark ? '#f1f5f9' : '#1e293b' }}>Medium</span>
                    </Stack>
                  </MenuItem>
                  <MenuItem value="high">
                    <Stack direction="row" alignItems="center" spacing={1}>
                      {getPriorityIcon('high')}
                      <span style={{ color: isDark ? '#f1f5f9' : '#1e293b' }}>High</span>
                    </Stack>
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                type="date"
                label="Due Date"
                value={formData.dueDate}
                onChange={handleChange('dueDate')}
                disabled={loading}
                size="medium"
                InputLabelProps={{ 
                  shrink: true,
                  sx: { color: isDark ? '#94a3b8' : '#64748b' }
                }}
                InputProps={{
                  sx: { 
                    borderRadius: 2,
                    background: isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                    color: isDark ? '#f1f5f9' : '#1e293b',
                  },
                  startAdornment: (
                    <ScheduleIcon 
                      sx={{ 
                        mr: 1, 
                        color: isDark ? '#94a3b8' : '#64748b'
                      }} 
                    />
                  )
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <Box>
                <TextField
                  fullWidth
                  label="Add Tags"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={handleTagInputKeyPress}
                  disabled={loading}
                  size="medium"
                  InputProps={{
                    sx: { 
                      borderRadius: 2,
                      background: isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                      '& .MuiInputBase-input': {
                        color: isDark ? '#f1f5f9' : '#1e293b',
                      },
                    },
                    startAdornment: (
                      <LabelIcon 
                        sx={{ 
                          mr: 1, 
                          color: isDark ? '#94a3b8' : '#64748b'
                        }} 
                      />
                    ),
                    endAdornment: (
                      <Button
                        onClick={handleAddTag}
                        disabled={!tagInput.trim() || loading}
                        size="small"
                        sx={{ 
                          minWidth: 'auto', 
                          mr: 1,
                          color: isDark ? '#818cf8' : '#6366f1'
                        }}
                      >
                        Add
                      </Button>
                    )
                  }}
                  helperText="Press Enter or click Add to include tags"
                  InputLabelProps={{
                    sx: { color: isDark ? '#94a3b8' : '#64748b' }
                  }}
                />
                
                {formData.tags.length > 0 && (
                  <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {formData.tags.map((tag, index) => (
                      <Chip
                        key={index}
                        label={tag}
                        onDelete={() => handleRemoveTag(tag)}
                        color="primary"
                        variant="outlined"
                        size="medium"
                        deleteIcon={<RemoveCircleIcon />}
                        disabled={loading}
                        sx={{ 
                          borderRadius: 1,
                          fontWeight: 500,
                          borderColor: isDark ? 'rgba(129, 140, 248, 0.3)' : 'rgba(99, 102, 241, 0.3)',
                          color: isDark ? '#a5b4fc' : '#6366f1',
                          background: isDark 
                            ? 'rgba(129, 140, 248, 0.1)'
                            : 'rgba(99, 102, 241, 0.05)',
                          '& .MuiChip-deleteIcon': {
                            color: isDark ? '#94a3b8' : '#64748b',
                            '&:hover': {
                              color: isDark ? '#ef4444' : '#dc2626',
                            },
                          },
                        }}
                      />
                    ))}
                  </Box>
                )}
              </Box>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 1, gap: 2 }}>
          <Button
            onClick={onClose}
            disabled={loading}
            variant="outlined"
            sx={{
              borderRadius: 2,
              px: 4,
              borderColor: isDark ? '#475569' : '#cbd5e1',
              color: isDark ? '#cbd5e1' : '#64748b',
              '&:hover': {
                borderColor: isDark ? '#94a3b8' : '#94a3b8',
                background: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.05)',
              },
            }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
            variant="contained"
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
            sx={{
              borderRadius: 2,
              px: 4,
              py: 1,
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                boxShadow: '0 8px 25px rgba(99, 102, 241, 0.4)',
              },
              '&:disabled': {
                background: isDark ? '#475569' : '#cbd5e1',
              },
            }}
          >
            {loading ? (
              'Saving...'
            ) : (
              task ? 'Update Task' : 'Create Task'
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default TaskForm;
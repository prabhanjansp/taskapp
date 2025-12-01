import { useState, useEffect, useCallback } from 'react';
import { taskAPI,testConnection  } from '../service/api';



export const useTasks = (initialFilters = {}) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalTasks: 0
  });
  const [isConnected, setIsConnected] = useState(false);

  // Test connection on component mount
  useEffect(() => {
    const checkConnection = async () => {
      const connected = await testConnection();
      setIsConnected(connected);
      if (!connected) {
        setError('Cannot connect to server. Please make sure the backend is running on port 5000.');
      }
    };
    checkConnection();
  }, []);

  const fetchTasks = useCallback(async () => {
    if (!isConnected) {
      setError('Server connection not available');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const response = await taskAPI.getTasks({
        ...filters,
        page: pagination.page,
        limit: pagination.limit
      });
      
      console.log('📦 Tasks response data:', response.data);
      
      // Handle response data
      const responseData = response.data;
      
      setTasks(responseData.tasks || []);
      setPagination(prev => ({
        ...prev,
        totalPages: responseData.totalPages || 1,
        totalTasks: responseData.totalTasks || 0
      }));
    } catch (err) {
      console.error('❌ Error in fetchTasks:', err);
      const errorMessage = err.message || 'Failed to fetch tasks';
      setError(errorMessage);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [filters, pagination.page, pagination.limit, isConnected]);

  useEffect(() => {
    if (isConnected) {
      fetchTasks();
    }
  }, [fetchTasks, isConnected]);

  const updateFilters = (newFilters) => {
    setFilters(newFilters);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const updatePagination = (updates) => {
    setPagination(prev => ({ ...prev, ...updates }));
  };

  const createTask = async (taskData) => {
    try {
      console.log('🆕 Creating task in hook:', taskData);
      const response = await taskAPI.createTask(taskData);
      await fetchTasks(); // Refresh the list
      console.log('✅ Task created successfully:', response.data);
      return response.data;
    } catch (err) {
      console.error('❌ Error creating task:', err);
      const errorMessage = err.message || 'Failed to create task';
      throw new Error(errorMessage);
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await taskAPI.updateTask(id, taskData);
      await fetchTasks(); // Refresh the list
      return response.data;
    } catch (err) {
      const errorMessage = err.message || 'Failed to update task';
      throw new Error(errorMessage);
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskAPI.deleteTask(id);
      await fetchTasks(); // Refresh the list
    } catch (err) {
      const errorMessage = err.message || 'Failed to delete task';
      throw new Error(errorMessage);
    }
  };

  const clearError = () => {
    setError(null);
  };

  const retryConnection = async () => {
    const connected = await testConnection();
    setIsConnected(connected);
    if (connected) {
      await fetchTasks();
    }
  };

  return {
    tasks,
    loading,
    error,
    filters,
    pagination,
    isConnected,
    fetchTasks,
    updateFilters,
    updatePagination,
    createTask,
    updateTask,
    deleteTask,
    clearError,
    retryConnection
  };
};
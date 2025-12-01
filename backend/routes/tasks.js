import express from 'express';
import Task from '../models/Task.js';
import asyncHandler from '../middleware/asyncHandler.js';
import { validateTask, validateTaskQuery } from '../middleware/validation.js';
import { createTaskLimiter } from '../middleware/rateLimit.js';

const router = express.Router();

// GET /api/tasks - Get all tasks with search, filter, pagination
router.get('/', validateTaskQuery, asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search,
    status,
    priority,
    sortBy = 'createdAt',
    sortOrder = 'desc'
  } = req.query;

  // Build query
  let query = {};
  
  // Search functionality
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { tags: { $in: [new RegExp(search, 'i')] } }
    ];
  }

  // Filter functionality
  if (status) query.status = status;
  if (priority) query.priority = priority;

  // Sort functionality
  const sort = {};
  sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

  // Execute query with pagination
  const tasks = await Task.find(query)
    .sort(sort)
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .lean(); // Use lean for better performance

  // Get total count for pagination
  const total = await Task.countDocuments(query);

  res.status(200).json({
    success: true,
    count: tasks.length,
    total,
    pagination: {
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    },
    data: tasks
  });
}));

// GET /api/tasks/:id - Get single task
router.get('/:id', asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  res.status(200).json({
    success: true,
    data: task
  });
}));

// POST /api/tasks - Create new task
router.post('/', createTaskLimiter, validateTask, asyncHandler(async (req, res) => {
  const task = new Task(req.body);
  const savedTask = await task.save();

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: savedTask
  });
}));

// PUT /api/tasks/:id - Update task
router.put('/:id', validateTask, asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { 
      new: true, 
      runValidators: true 
    }
  );

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Task updated successfully',
    data: task
  });
}));

// PATCH /api/tasks/:id - Partial update (mainly for status)
router.patch('/:id', asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { 
      new: true, 
      runValidators: true 
    }
  );

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Task updated successfully',
    data: task
  });
}));

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: 'Task not found'
    });
  }

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully'
  });
}));

// GET /api/tasks/stats/overview - Get task statistics
router.get('/stats/overview', asyncHandler(async (req, res) => {
  const stats = await Task.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);

  const total = await Task.countDocuments();
  const overdue = await Task.countDocuments({
    dueDate: { $lt: new Date() },
    status: { $ne: 'completed' }
  });

  res.status(200).json({
    success: true,
    data: {
      total,
      overdue,
      byStatus: stats
    }
  });
}));

export default router;
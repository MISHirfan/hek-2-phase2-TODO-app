import { useState, useEffect } from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ userId, onTaskUpdate, onTaskDelete }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    sort: 'created_date',
    order: 'desc'
  });

  // In a real app, this would fetch from the API
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        // Mock data for now - in a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay

        const mockTasks = [
          { id: 1, user_id: userId, title: 'Complete project proposal', description: 'Finish the project proposal document for client review', completed: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
          { id: 2, user_id: userId, title: 'Schedule team meeting', description: 'Coordinate with team members for weekly sync', completed: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
          { id: 3, user_id: userId, title: 'Review quarterly reports', description: 'Analyze financial reports for Q4', completed: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
          { id: 4, user_id: userId, title: 'Update project timeline', description: 'Adjust project milestones based on new requirements', completed: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
        ];

        setTasks(mockTasks);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchTasks();
  }, [userId, filters]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  if (loading) return (
    <div className="bg-white shadow rounded-xl overflow-hidden border border-gray-200">
      <div className="animate-pulse p-6">
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0">
              <div className="flex items-center">
                <div className="h-5 w-5 bg-gray-200 rounded mr-3"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-48"></div>
                </div>
              </div>
              <div className="flex space-x-2">
                <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
                <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
      <div className="flex">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <p className="text-sm text-red-700">
            <span className="font-medium">Error! </span>{error}
          </p>
        </div>
      </div>
    </div>
  );

  // Apply filters to tasks
  let filteredTasks = [...tasks];

  if (filters.status === 'pending') {
    filteredTasks = filteredTasks.filter(task => !task.completed);
  } else if (filters.status === 'completed') {
    filteredTasks = filteredTasks.filter(task => task.completed);
  }

  // Apply sorting
  filteredTasks.sort((a, b) => {
    if (filters.sort === 'title') {
      if (filters.order === 'asc') {
        return a.title.localeCompare(b.title);
      } else {
        return b.title.localeCompare(a.title);
      }
    } else if (filters.sort === 'created_date') {
      if (filters.order === 'asc') {
        return new Date(a.created_at) - new Date(b.created_at);
      } else {
        return new Date(b.created_at) - new Date(a.created_at);
      }
    }
    return 0;
  });

  return (
    <div className="bg-white shadow rounded-xl overflow-hidden border border-gray-200">
      {/* Filter Controls */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap gap-4">
            <div>
              <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                id="status-filter"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
              >
                <option value="all">All Tasks</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div>
              <label htmlFor="sort-filter" className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
              <select
                id="sort-filter"
                value={filters.sort}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
              >
                <option value="created_date">Date Created</option>
                <option value="title">Title</option>
              </select>
            </div>

            <div>
              <label htmlFor="order-filter" className="block text-sm font-medium text-gray-700 mb-1">Order</label>
              <select
                id="order-filter"
                value={filters.order}
                onChange={(e) => handleFilterChange('order', e.target.value)}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
              >
                <option value="desc">Descending</option>
                <option value="asc">Ascending</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">No tasks found</h3>
          <p className="mt-1 text-gray-500">Get started by creating a new task.</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onTaskUpdate={onTaskUpdate}
              onTaskDelete={onTaskDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FiMoreVertical } from 'react-icons/fi';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import toast from 'react-hot-toast';

const AllUsers = () => {
  const axiosSecure = useAxiosSecure();
  const [filter, setFilter] = useState('all');

  // React Query: Load all users based on status filter
  const {
    data: users = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['users', filter],
    queryFn: async () => {
      const { data } = await axiosSecure(`/users?status=${filter}`);
      return data.users;
    },
  });

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axiosSecure.patch(`/users/${id}/status`, { status: newStatus });
      toast.success(`User ${newStatus}`);
      refetch();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleRoleUpdate = async (id, role) => {
    try {
      await axiosSecure.patch(`/users/${id}/role`, { role });
      toast.success(`Role changed to ${role}`);
      refetch();
    } catch {
      toast.error('Failed to update role');
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">All Users</h2>
        <select
          className="border border-gray-300 px-3 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      {/* Table */}
      {isLoading ? (
        <p className="text-center text-gray-500">Loading users...</p>
      ) : (
        <div className="overflow-x-auto rounded-lg shadow-sm border border-gray-200">
          <table className="w-full table-auto border-collapse text-left">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 text-gray-600">Avatar</th>
                <th className="p-3 text-gray-600">Name</th>
                <th className="p-3 text-gray-600">Email</th>
                <th className="p-3 text-gray-600">Role</th>
                <th className="p-3 text-gray-600">Status</th>
                <th className="p-3 text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
              {users.map((user) => (
                <tr key={user._id} className="border-t hover:bg-gray-50 transition-colors">
                  <td className="p-3">
                    <img
                      src={user?.image}
                      alt="avatar"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </td>
                  <td className="p-3 font-medium text-gray-700">{user.name}</td>
                  <td className="p-3 text-gray-600">{user.email}</td>
                  <td className="p-3 capitalize text-gray-700">{user.role}</td>
                  <td className="p-3 capitalize text-gray-700">{user.status}</td>
                  <td className="p-3 relative">
                    <div className="dropdown dropdown-left">
                      <button
                        tabIndex={0}
                        className="btn btn-sm btn-outline border-gray-300 hover:bg-gray-100 transition-colors"
                      >
                        <FiMoreVertical />
                      </button>
                      <ul
                        tabIndex={0}
                        className="dropdown-content menu p-2 shadow-lg bg-white rounded-md w-48 z-10 border border-gray-200"
                      >
                        {user.status === 'active' && (
                          <li>
                            <button
                              onClick={() => handleStatusUpdate(user._id, 'blocked')}
                              className="hover:bg-red-100 rounded"
                            >
                              Block
                            </button>
                          </li>
                        )}
                        {user.status === 'blocked' && (
                          <li>
                            <button
                              onClick={() => handleStatusUpdate(user._id, 'active')}
                              className="hover:bg-green-100 rounded"
                            >
                              Unblock
                            </button>
                          </li>
                        )}
                        {user.role !== 'volunteer' && (
                          <li>
                            <button
                              onClick={() => handleRoleUpdate(user._id, 'volunteer')}
                              className="hover:bg-blue-100 rounded"
                            >
                              Make Volunteer
                            </button>
                          </li>
                        )}
                        {user.role !== 'admin' && (
                          <li>
                            <button
                              onClick={() => handleRoleUpdate(user._id, 'admin')}
                              className="hover:bg-yellow-100 rounded"
                            >
                              Make Admin
                            </button>
                          </li>
                        )}
                      </ul>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};


export default AllUsers;






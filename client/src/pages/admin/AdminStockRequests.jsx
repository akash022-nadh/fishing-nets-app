import { useState, useEffect } from 'react';
import { Eye, Calendar } from 'lucide-react';
import { stockRequestsAPI } from '../../utils/api';
import Loading from '../../components/Loading';
import { formatDateTime, getStatusColor } from '../../utils/helpers';
import toast from 'react-hot-toast';

const AdminStockRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [responseData, setResponseData] = useState({
    status: '',
    adminResponse: '',
    estimatedAvailability: '',
  });

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await stockRequestsAPI.getAll();
      setRequests(response.data.requests);
    } catch (error) {
      toast.error('Failed to fetch stock requests');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (request) => {
    setSelectedRequest(request);
    setResponseData({
      status: request.status,
      adminResponse: request.adminResponse || '',
      estimatedAvailability: request.estimatedAvailability || '',
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedRequest(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await stockRequestsAPI.update(selectedRequest._id, responseData);
      toast.success('Stock request updated');
      handleCloseModal();
      fetchRequests();
    } catch (error) {
      toast.error('Failed to update stock request');
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Stock Requests</h1>
        <p className="text-gray-600">{requests.length} total requests</p>
      </div>

      {/* Requests Table */}
      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {requests.map((request) => (
              <tr key={request._id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">{request.productName}</div>
                  <div className="text-sm text-gray-500">{request.category}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">{request.user?.name}</div>
                  <div className="text-sm text-gray-500">{request.contactEmail}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {formatDateTime(request.createdAt)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {request.quantity}
                </td>
                <td className="px-6 py-4">
                  <span className={`badge ${getStatusColor(request.status)}`}>
                    {request.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleOpenModal(request)}
                    className="text-primary-600 hover:text-primary-900"
                  >
                    <Eye className="h-5 w-5 inline" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-6">Stock Request Details</h2>
              
              {/* Request Info */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg space-y-2">
                <div>
                  <span className="text-sm text-gray-600">Product:</span>
                  <p className="font-medium">{selectedRequest.productName}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Category:</span>
                  <p className="font-medium">{selectedRequest.category}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Specifications:</span>
                  <p className="font-medium">{selectedRequest.specifications}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Quantity:</span>
                  <p className="font-medium">{selectedRequest.quantity}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Urgency:</span>
                  <span className={`badge badge-${selectedRequest.urgency === 'high' ? 'danger' : selectedRequest.urgency === 'medium' ? 'warning' : 'info'}`}>
                    {selectedRequest.urgency}
                  </span>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Customer:</span>
                  <p className="font-medium">{selectedRequest.user?.name}</p>
                  <p className="text-sm text-gray-600">{selectedRequest.contactEmail}</p>
                  <p className="text-sm text-gray-600">{selectedRequest.contactPhone}</p>
                </div>
                {selectedRequest.additionalNotes && (
                  <div>
                    <span className="text-sm text-gray-600">Additional Notes:</span>
                    <p className="font-medium">{selectedRequest.additionalNotes}</p>
                  </div>
                )}
              </div>

              {/* Response Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    value={responseData.status}
                    onChange={(e) => setResponseData({ ...responseData, status: e.target.value })}
                    className="input"
                    required
                  >
                    <option value="pending">Pending</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="available">Available</option>
                    <option value="unavailable">Unavailable</option>
                    <option value="fulfilled">Fulfilled</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Admin Response
                  </label>
                  <textarea
                    value={responseData.adminResponse}
                    onChange={(e) => setResponseData({ ...responseData, adminResponse: e.target.value })}
                    rows="4"
                    className="input"
                    placeholder="Provide feedback to the customer..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Estimated Availability Date
                  </label>
                  <input
                    type="date"
                    value={responseData.estimatedAvailability}
                    onChange={(e) => setResponseData({ ...responseData, estimatedAvailability: e.target.value })}
                    className="input"
                  />
                </div>

                <div className="flex space-x-4 pt-4">
                  <button type="submit" className="btn btn-primary flex-1">
                    Update Request
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminStockRequests;

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Plus, Eye, Calendar } from 'lucide-react';
import { stockRequestsAPI } from '../utils/api';
import Loading from '../components/Loading';
import { formatDateTime, getStatusColor } from '../utils/helpers';
import toast from 'react-hot-toast';

const StockRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Stock Requests</h1>
          <p className="text-gray-600">Request products that are currently unavailable</p>
        </div>
        <Link to="/stock-requests/new" className="btn btn-primary flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>New Request</span>
        </Link>
      </div>

      {/* Requests List */}
      {requests.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-24 w-24 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No stock requests yet</h2>
          <p className="text-gray-600 mb-8">
            Can't find what you're looking for? Submit a stock request!
          </p>
          <Link to="/stock-requests/new" className="btn btn-primary">
            Create Request
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <div key={request._id} className="card hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Request Info */}
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold text-lg">{request.productName}</h3>
                    <span className={`badge ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                    <span className={`badge badge-${request.urgency === 'high' ? 'danger' : request.urgency === 'medium' ? 'warning' : 'info'}`}>
                      {request.urgency} priority
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Category:</span> {request.category}
                    </div>
                    <div>
                      <span className="font-medium">Quantity:</span> {request.quantity}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {formatDateTime(request.createdAt)}
                    </div>
                  </div>

                  {/* Specifications Preview */}
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                    {request.specifications}
                  </p>

                  {/* Admin Response */}
                  {request.adminResponse && (
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm font-semibold text-blue-900 mb-1">Admin Response:</p>
                      <p className="text-sm text-blue-800">{request.adminResponse}</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  <Link
                    to={`/stock-requests/${request._id}`}
                    className="btn btn-primary flex items-center space-x-2"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StockRequests;

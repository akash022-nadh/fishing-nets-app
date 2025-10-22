const express = require('express');
const router = express.Router();
const StockRequest = require('../models/StockRequest');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/stock-requests
// @desc    Create new stock request
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const {
      productName,
      category,
      specifications,
      quantity,
      urgency,
      contactPhone,
      contactEmail,
      additionalNotes,
    } = req.body;

    const stockRequest = await StockRequest.create({
      user: req.user.id,
      productName,
      category,
      specifications,
      quantity,
      urgency,
      contactPhone,
      contactEmail,
      additionalNotes,
    });

    const populatedRequest = await StockRequest.findById(stockRequest._id)
      .populate('user', 'name email phone');

    res.status(201).json({
      success: true,
      stockRequest: populatedRequest,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// @route   GET /api/stock-requests
// @desc    Get stock requests (user's own or all for admin)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let query = {};

    // If not admin, only show user's requests
    if (req.user.role !== 'admin') {
      query.user = req.user.id;
    }

    const { status, page = 1, limit = 10 } = req.query;

    if (status) {
      query.status = status;
    }

    const requests = await StockRequest.find(query)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await StockRequest.countDocuments(query);

    res.status(200).json({
      success: true,
      count: requests.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      requests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// @route   GET /api/stock-requests/:id
// @desc    Get single stock request
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const request = await StockRequest.findById(req.params.id)
      .populate('user', 'name email phone');

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Stock request not found',
      });
    }

    // Make sure user is request owner or admin
    if (request.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this request',
      });
    }

    res.status(200).json({
      success: true,
      request,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// @route   PUT /api/stock-requests/:id
// @desc    Update stock request
// @access  Private/Admin
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const { status, adminResponse, estimatedAvailability } = req.body;

    let request = await StockRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Stock request not found',
      });
    }

    if (status) request.status = status;
    if (adminResponse) request.adminResponse = adminResponse;
    if (estimatedAvailability) request.estimatedAvailability = estimatedAvailability;

    await request.save();

    const updatedRequest = await StockRequest.findById(request._id)
      .populate('user', 'name email phone');

    res.status(200).json({
      success: true,
      request: updatedRequest,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// @route   DELETE /api/stock-requests/:id
// @desc    Delete stock request
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const request = await StockRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Stock request not found',
      });
    }

    // Make sure user is request owner or admin
    if (request.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this request',
      });
    }

    await request.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Stock request deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;

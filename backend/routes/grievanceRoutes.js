const express = require('express');
const router = express.Router();
const { grievances } = require('../data/db');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

// FR-6 Submit Complaint (Citizen)
router.post('/', verifyToken, (req, res) => {
  const { category, schemeName, subject, description, district, state } = req.body;

  if (!subject || !description) {
    return res.status(400).json({ success: false, message: 'Subject and description are required.' });
  }

  const ticketId = `GRV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const now = new Date().toISOString();

  const newGrievance = {
    id: ticketId,
    userId: req.user.id,
    citizenName: req.user.fullName,
    citizenEmail: req.user.email,
    citizenPhone: req.user.phone || '9876543210',
    category: category || 'General Welfare',
    schemeName: schemeName || 'General Inquiry',
    subject,
    description,
    district: district || 'Lucknow',
    state: state || 'Uttar Pradesh',
    status: 'Submitted', // Submitted, Under Review, Resolved, Closed
    officerResponse: '',
    officerUpdatedBy: '',
    createdAt: now,
    updatedAt: now,
    timeline: [
      { status: 'Submitted', note: 'Grievance submitted by citizen', timestamp: now }
    ]
  };

  grievances.unshift(newGrievance);

  res.status(201).json({
    success: true,
    message: 'Grievance submitted successfully!',
    ticketId,
    grievance: newGrievance
  });
});

// Get Grievances for current user OR all grievances for Officer/Admin
router.get('/', verifyToken, (req, res) => {
  if (req.user.role === 'Citizen') {
    const userGrievances = grievances.filter(g => g.userId === req.user.id);
    return res.json({ success: true, grievances: userGrievances });
  }

  // Officer / Admin gets all grievances (with optional status filter)
  const { status, district } = req.query;
  let filtered = [...grievances];

  if (status) {
    filtered = filtered.filter(g => g.status.toLowerCase() === status.toLowerCase());
  }

  if (district) {
    filtered = filtered.filter(g => g.district.toLowerCase() === district.toLowerCase());
  }

  res.json({ success: true, count: filtered.length, grievances: filtered });
});

// Get Grievance by Ticket ID
router.get('/:id', (req, res) => {
  const grievance = grievances.find(g => g.id === req.params.id);
  if (!grievance) {
    return res.status(404).json({ success: false, message: 'Grievance ticket not found' });
  }
  res.json({ success: true, grievance });
});

// Officer / Admin: Update Grievance Status & Response
router.put('/:id/status', verifyToken, authorizeRoles('Officer', 'Admin'), (req, res) => {
  const { status, responseNote } = req.body;
  const grievance = grievances.find(g => g.id === req.params.id);

  if (!grievance) {
    return res.status(404).json({ success: false, message: 'Grievance ticket not found' });
  }

  const validStatuses = ['Submitted', 'Under Review', 'Resolved', 'Closed'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status value.' });
  }

  const now = new Date().toISOString();
  grievance.status = status;
  if (responseNote) {
    grievance.officerResponse = responseNote;
  }
  grievance.officerUpdatedBy = req.user.fullName;
  grievance.updatedAt = now;
  grievance.timeline.push({
    status,
    note: responseNote || `Status updated to ${status}`,
    timestamp: now
  });

  res.json({
    success: true,
    message: `Grievance ticket ${grievance.id} updated to ${status}`,
    grievance
  });
});

module.exports = router;

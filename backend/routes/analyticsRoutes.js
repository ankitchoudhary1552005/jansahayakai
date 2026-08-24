const express = require('express');
const router = express.Router();
const { users, schemes, grievances } = require('../data/db');

// FR-7 Administrative Reports & Insights
router.get('/', (req, res) => {
  const totalUsers = users.length + 12450; // Add baseline mock count for real feel
  const totalGrievances = grievances.length + 8420;
  const resolvedGrievances = grievances.filter(g => g.status === 'Resolved').length + 7150;
  const underReviewGrievances = grievances.filter(g => g.status === 'Under Review').length + 850;
  const pendingGrievances = grievances.filter(g => g.status === 'Submitted').length + 420;

  const resolutionRate = ((resolvedGrievances / totalGrievances) * 100).toFixed(1);

  // Scheme recommendation & query stats by Category
  const categoryStats = [
    { category: 'Agriculture', applications: 4520, recommendations: 12400 },
    { category: 'Education', applications: 3890, recommendations: 18900 },
    { category: 'Healthcare', applications: 2940, recommendations: 14200 },
    { category: 'Women & Child', applications: 1850, recommendations: 9100 },
    { category: 'Business & Entrepreneurship', applications: 1420, recommendations: 6500 },
    { category: 'Housing', applications: 2100, recommendations: 8800 }
  ];

  // District-wise service usage reports
  const districtStats = [
    { district: 'Lucknow', users: 3420, grievances: 1250, resolved: 1120 },
    { district: 'Varanasi', users: 2850, grievances: 980, resolved: 890 },
    { district: 'Kanpur Urban', users: 2410, grievances: 870, resolved: 760 },
    { district: 'Gorakhpur', users: 1980, grievances: 650, resolved: 580 },
    { district: 'Agra', users: 1760, grievances: 540, resolved: 490 }
  ];

  res.json({
    success: true,
    summary: {
      totalUsers,
      totalGrievances,
      resolvedGrievances,
      underReviewGrievances,
      pendingGrievances,
      resolutionRate: `${resolutionRate}%`,
      totalSchemes: schemes.length
    },
    categoryStats,
    districtStats
  });
});

module.exports = router;

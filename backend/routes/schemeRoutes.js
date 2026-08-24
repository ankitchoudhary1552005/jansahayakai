const express = require('express');
const router = express.Router();
const { schemes } = require('../data/db');

// Calculate AI Scheme Match Score & Reason
function calculateSchemeEligibility(profile, scheme) {
  let score = 50; // base score
  let reasons = [];
  let ineligible = false;

  // 1. Age check
  const age = parseInt(profile.age) || 25;
  if (age < scheme.minAge || age > scheme.maxAge) {
    ineligible = true;
    reasons.push(`Age (${age}) is outside required range (${scheme.minAge}-${scheme.maxAge} years).`);
  } else {
    score += 15;
    reasons.push(`Age matches criteria (${scheme.minAge}-${scheme.maxAge} years).`);
  }

  // 2. Gender check
  if (scheme.gender !== 'All' && profile.gender && profile.gender !== 'All') {
    if (scheme.gender.toLowerCase() === profile.gender.toLowerCase()) {
      score += 20;
      reasons.push(`Gender requirement (${scheme.gender}) met.`);
    } else {
      ineligible = true;
      reasons.push(`Scheme is exclusively for ${scheme.gender}.`);
    }
  } else {
    score += 10;
  }

  // 3. Occupation match
  if (profile.occupation) {
    const occMatch = scheme.occupation.some(occ => 
      occ === 'Any' || occ.toLowerCase() === profile.occupation.toLowerCase() || profile.occupation === 'Any'
    );
    if (occMatch) {
      score += 20;
      reasons.push(`Occupation (${profile.occupation}) aligns with target group.`);
    } else {
      score -= 15;
      reasons.push(`Targeted primarily at: ${scheme.occupation.join(', ')}.`);
    }
  }

  // 4. Income Category match
  if (profile.incomeCategory) {
    if (scheme.maxIncomeCategory === 'All') {
      score += 15;
      reasons.push(`No income restriction for this scheme.`);
    } else if (profile.incomeCategory === 'Low') {
      score += 25;
      reasons.push(`Qualifies under Low Income Category.`);
    } else if (profile.incomeCategory === 'Medium' && scheme.maxIncomeCategory !== 'Low') {
      score += 15;
    } else {
      score -= 20;
      reasons.push(`Priority given to Low Income Category applicants.`);
    }
  }

  // Cap score between 0 and 99%
  let finalScore = ineligible ? Math.min(score, 35) : Math.min(Math.max(score, 60), 98);
  if (finalScore >= 80) {
    reasons.unshift("🌟 High Priority Match: Strong alignment with citizen demographic profile.");
  }

  return {
    score: finalScore,
    isEligible: !ineligible && finalScore >= 50,
    reasons
  };
}

// Get All Schemes (with search & filter)
router.get('/', (req, res) => {
  const { category, search, gender, occupation } = req.query;
  let result = [...schemes];

  if (category && category !== 'All') {
    result = result.filter(s => s.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(s => 
      s.title.toLowerCase().includes(q) || 
      s.description.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
    );
  }

  res.json({ success: true, count: result.length, schemes: result });
});

// Get Single Scheme Details
router.get('/:id', (req, res) => {
  const scheme = schemes.find(s => s.id === req.params.id);
  if (!scheme) {
    return res.status(404).json({ success: false, message: 'Scheme not found' });
  }
  res.json({ success: true, scheme });
});

// FR-4 AI Scheme Recommendation Endpoint
router.post('/recommend', (req, res) => {
  const { age, gender, occupation, incomeCategory, socialCategory, state, familyMembers } = req.body;

  const profile = {
    age: parseInt(age) || 25,
    gender: gender || 'All',
    occupation: occupation || 'Other',
    incomeCategory: incomeCategory || 'Low',
    socialCategory: socialCategory || 'General',
    state: state || 'Uttar Pradesh',
    familyMembers: parseInt(familyMembers) || 3
  };

  const recommendations = schemes.map(scheme => {
    const eval = calculateSchemeEligibility(profile, scheme);
    return {
      ...scheme,
      matchScore: eval.score,
      isEligible: eval.isEligible,
      reasons: eval.reasons
    };
  })
  .sort((a, b) => b.matchScore - a.matchScore);

  res.json({
    success: true,
    profile,
    totalEvaluated: recommendations.length,
    recommendations
  });
});

module.exports = router;

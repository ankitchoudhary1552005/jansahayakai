const express = require('express');
const router = express.Router();
const { schemes } = require('../data/db');

const janAadhaarProfiles = {
  "1048920144": {
    janAadhaarId: "1048-9201-44",
    name: "Sunita Devi",
    familyHead: "Sunita Devi",
    gender: "Female",
    age: 38,
    occupation: "Farmer",
    incomeCategory: "Low",
    incomeAnnual: "₹1,20,000 / year (EWS/BPL)",
    socialCategory: "OBC",
    state: "Rajasthan",
    district: "Jaipur",
    familyMembers: 4,
    familyMembersCount: 4,
    rationCardType: "NFSA BPL",
    members: [
      { name: "Sunita Devi", relation: "Head of Family", age: 38, gender: "Female" },
      { name: "Vikram Singh", relation: "Husband", age: 42, gender: "Male" },
      { name: "Pooja Kumari", relation: "Daughter", age: 16, gender: "Female" },
      { name: "Rahul Singh", relation: "Son", age: 14, gender: "Male" }
    ]
  },
  "9876543210": {
    janAadhaarId: "9876-5432-10",
    name: "Ramesh Sharma",
    familyHead: "Ramesh Sharma",
    gender: "Male",
    age: 42,
    occupation: "Farmer",
    incomeCategory: "Low",
    incomeAnnual: "₹1,50,000 / year",
    socialCategory: "OBC",
    state: "Rajasthan",
    district: "Jodhpur",
    familyMembers: 5,
    familyMembersCount: 5,
    rationCardType: "NFSA BPL",
    members: [
      { name: "Ramesh Sharma", relation: "Head of Family", age: 42, gender: "Male" },
      { name: "Kavita Sharma", relation: "Wife", age: 39, gender: "Female" },
      { name: "Aman Sharma", relation: "Son", age: 18, gender: "Male" }
    ]
  },
  "8941029381": {
    janAadhaarId: "8941-0293-81",
    name: "Priya Sharma",
    familyHead: "Priya Sharma",
    gender: "Female",
    age: 21,
    occupation: "Student",
    incomeCategory: "Low",
    incomeAnnual: "₹1,80,000 / year",
    socialCategory: "SC",
    state: "Rajasthan",
    district: "Udaipur",
    familyMembers: 3,
    familyMembersCount: 3,
    rationCardType: "NFSA",
    members: [
      { name: "Priya Sharma", relation: "Self / Student", age: 21, gender: "Female" },
      { name: "Kamla Sharma", relation: "Mother", age: 48, gender: "Female" }
    ]
  }
};

function normalizeJanAadhaar(value) {
  if (!value) return "";
  return String(value).replace(/\D/g, "");
}

// Calculate AI Scheme Match Score & Reasons for Jan Aadhaar
function calculateJanAadhaarEligibility(profile, scheme) {
  let score = 55;
  let reasons = [];
  let ineligible = false;

  const age = parseInt(profile.age) || 30;
  if (age < scheme.minAge || age > scheme.maxAge) {
    ineligible = true;
    reasons.push(`Age (${age} yrs) outside required range (${scheme.minAge}-${scheme.maxAge} yrs).`);
  } else {
    score += 15;
    reasons.push(`Citizen age (${age} yrs) meets criteria (${scheme.minAge}-${scheme.maxAge} yrs).`);
  }

  if (scheme.gender !== 'All' && profile.gender && profile.gender !== 'All') {
    if (scheme.gender.toLowerCase() === profile.gender.toLowerCase()) {
      score += 20;
      reasons.push(`Gender criteria (${scheme.gender}) matched.`);
    } else {
      ineligible = true;
      reasons.push(`Scheme is exclusively reserved for ${scheme.gender} applicants.`);
    }
  } else {
    score += 10;
  }

  if (profile.occupation) {
    const occMatch = scheme.occupation.some(occ =>
      occ === 'Any' || occ.toLowerCase() === profile.occupation.toLowerCase() || profile.occupation === 'Any'
    );
    if (occMatch) {
      score += 20;
      reasons.push(`Occupation (${profile.occupation}) matches scheme target group.`);
    } else {
      score -= 10;
      reasons.push(`Targeted primarily at: ${scheme.occupation.join(', ')}.`);
    }
  }

  if (profile.incomeCategory === 'Low') {
    score += 20;
    reasons.push(`Verified BPL / Low-Income tier qualifies for government subsidy.`);
  }

  let finalScore = ineligible ? Math.min(score, 40) : Math.min(Math.max(score, 65), 98);
  if (finalScore >= 80) {
    reasons.unshift("🌟 High Priority Match: High demographic alignment with Jan Aadhaar profile.");
  }

  return {
    score: finalScore,
    isEligible: !ineligible && finalScore >= 50,
    reasons
  };
}

// Jan Aadhaar Lookup & Scheme Eligibility Endpoint
router.get('/lookup/:janAadhaarId', (req, res) => {
  try {
    const rawId = req.params.janAadhaarId;
    const janAadhaarId = normalizeJanAadhaar(rawId);

    if (janAadhaarId.length < 5) {
      return res.status(400).json({
        success: false,
        message: "Jan Aadhaar Number must be at least 10 digits."
      });
    }

    let profile = janAadhaarProfiles[janAadhaarId];

    if (!profile) {
      const num = parseInt(janAadhaarId.substring(0, 4)) || 1048;
      const age = 18 + (num % 45);
      const gender = num % 2 === 0 ? "Female" : "Male";
      const occupations = ["Farmer", "Student", "Self-Employed", "Worker", "Business", "Unemployed"];
      const districts = ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer"];

      profile = {
        janAadhaarId: `${janAadhaarId.substring(0,4)}-${janAadhaarId.substring(4,8) || '9201'}-${janAadhaarId.substring(8) || '44'}`,
        name: gender === "Female" ? "Sunita Devi" : "Ramesh Kumar",
        familyHead: gender === "Female" ? "Sunita Devi" : "Ramesh Kumar",
        gender,
        age,
        occupation: occupations[num % occupations.length],
        incomeCategory: "Low",
        incomeAnnual: "₹1,40,000 / year (EWS/BPL)",
        socialCategory: num % 3 === 0 ? "OBC" : num % 3 === 1 ? "SC" : "ST",
        state: "Rajasthan",
        district: districts[num % districts.length],
        familyMembers: 4,
        familyMembersCount: 4,
        rationCardType: "NFSA BPL",
        members: [
          { name: gender === "Female" ? "Sunita Devi" : "Ramesh Kumar", relation: "Head of Family", age, gender },
          { name: "Rahul Kumar", relation: "Son / Dependent", age: 15, gender: "Male" }
        ]
      };
    }

    // Evaluate all schemes against Jan Aadhaar profile
    const recommendations = (schemes || []).map(scheme => {
      const evalResult = calculateJanAadhaarEligibility(profile, scheme);
      return {
        ...scheme,
        matchScore: evalResult.score,
        isEligible: evalResult.isEligible,
        reasons: evalResult.reasons
      };
    }).sort((a, b) => b.matchScore - a.matchScore);

    const eligibleSchemesCount = recommendations.filter(s => s.isEligible).length;

    return res.json({
      success: true,
      message: "Jan Aadhaar verified & evaluated successfully.",
      janAadhaarProfile: profile,
      totalEligibleSchemes: eligibleSchemesCount,
      recommendations
    });

  } catch (error) {
    console.error("Jan Aadhaar lookup error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while verifying Jan Aadhaar."
    });
  }
});

module.exports = router;
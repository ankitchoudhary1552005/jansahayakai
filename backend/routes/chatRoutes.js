const express = require('express');
const router = express.Router();
const { schemes } = require('../data/db');

// FR-5 Government Service Chatbot Assistant
router.post('/query', (req, res) => {
  const { message, language = 'en' } = req.body;

  if (!message || message.trim() === '') {
    return res.status(400).json({ success: false, message: 'Message content is required.' });
  }

  const q = message.toLowerCase();

  // 1. Check for specific scheme mentions
  const matchedScheme = schemes.find(s => 
    q.includes(s.title.toLowerCase()) || 
    q.includes(s.category.toLowerCase()) ||
    (q.includes('farmer') && s.category === 'Agriculture') ||
    ((q.includes('student') || q.includes('scholarship')) && s.category === 'Education') ||
    ((q.includes('health') || q.includes('hospital') || q.includes('doctor')) && s.category === 'Healthcare') ||
    ((q.includes('girl') || q.includes('daughter') || q.includes('woman')) && s.category === 'Women & Child') ||
    ((q.includes('loan') || q.includes('business')) && s.category === 'Business & Entrepreneurship') ||
    ((q.includes('house') || q.includes('home')) && s.category === 'Housing')
  );

  let replyText = "";
  let suggestedSchemes = [];

  if (q.includes('hello') || q.includes('hi') || q.includes('namaste')) {
    replyText = language === 'hi'
      ? "नमस्ते! मैं जन सहायक AI हूँ। मैं आपको सरकारी योजनाओं की जानकारी, पात्रता जाँच और शिकायत दर्ज करने में मदद कर सकता हूँ। आप मुझसे क्या पूछना चाहते हैं?"
      : "Hello! I am Jan Sahayak AI. I can assist you with discovering government schemes, checking eligibility criteria, step-by-step application guidance, and tracking grievances. How can I help you today?";
  } else if (q.includes('grievance') || q.includes('complaint') || q.includes('shikayat') || q.includes('track')) {
    replyText = language === 'hi'
      ? "आप पोर्टल के 'Grievance Portal' अनुभाग में जाकर अपनी शिकायत दर्ज कर सकते हैं। शिकायत दर्ज करने के बाद आपको एक विशिष्ट टिकट आईडी (जैसे GRV-2026-8941) मिलेगी जिससे आप स्थिति ट्रैक कर सकते हैं।"
      : "You can submit a grievance or track your existing complaint by visiting the 'Grievances' section on the portal. Every registered complaint generates a unique Ticket ID (e.g. GRV-2026-8941) for real-time tracking.";
  } else if (matchedScheme) {
    suggestedSchemes = [matchedScheme];
    replyText = language === 'hi'
      ? `यहाँ **${matchedScheme.title}** की जानकारी दी गई है:\n\n• **लाभ:** ${matchedScheme.benefitAmount}\n• **विवरण:** ${matchedScheme.description}\n• **पात्रता:** ${matchedScheme.eligibilityExplanation}\n• **आवश्यक दस्तावेज:** ${matchedScheme.documentsRequired.join(', ')}`
      : `Here are the details for **${matchedScheme.title}**:\n\n• **Benefits:** ${matchedScheme.benefitAmount}\n• **Overview:** ${matchedScheme.description}\n• **Eligibility:** ${matchedScheme.eligibilityExplanation}\n• **Required Documents:** ${matchedScheme.documentsRequired.join(', ')}`;
  } else {
    suggestedSchemes = schemes.slice(0, 3);
    replyText = language === 'hi'
      ? "यहाँ कुछ प्रमुख सरकारी योजनाएँ दी गई हैं जो आपके काम आ सकती हैं। कृपया अपनी विशेष जानकारी (जैसे आयु, व्यवसाय, आय) दर्ज करके AI सिफ़ारिश इंजन की मदद लें।"
      : "Here are some popular government schemes that match citizen inquiries. You can also run our AI Scheme Recommendation Engine to get customized matches based on your age, occupation, and income!";
  }

  res.json({
    success: true,
    reply: replyText,
    suggestedSchemes,
    timestamp: new Date().toISOString()
  });
});

module.exports = router;

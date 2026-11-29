import { mockProperties } from '../utils/mockProperties.js';

export const handleAIChat = async (req, res) => {
  const { message, city, userRole } = req.body;

  if (!message) {
    return res.status(400).json({ message: 'Query message is required' });
  }

  try {
    const query = message.toLowerCase();
    
    // Filter properties based on query keywords
    let matchedProperties = mockProperties;
    if (city) {
      matchedProperties = matchedProperties.filter(p => p.city?.toLowerCase() === city.toLowerCase());
    }

    if (query.includes('monaco')) {
      matchedProperties = matchedProperties.filter(p => p.city?.toLowerCase() === 'monaco');
    } else if (query.includes('dubai')) {
      matchedProperties = matchedProperties.filter(p => p.city?.toLowerCase() === 'dubai');
    } else if (query.includes('mumbai')) {
      matchedProperties = matchedProperties.filter(p => p.city?.toLowerCase() === 'mumbai');
    } else if (query.includes('ahmedabad')) {
      matchedProperties = matchedProperties.filter(p => p.city?.toLowerCase() === 'ahmedabad');
    } else if (query.includes('new york')) {
      matchedProperties = matchedProperties.filter(p => p.city?.toLowerCase() === 'new york');
    } else if (query.includes('london')) {
      matchedProperties = matchedProperties.filter(p => p.city?.toLowerCase() === 'london');
    }

    const topMatches = matchedProperties.slice(0, 3);
    const disclaimer = "Estimated Market Value / Informational AI Recommendation only. Not a certified appraisal.";

    let responseText = `Based on EstateX AI telemetry analysis for ${city || 'global luxury markets'}:\n\n`;

    if (topMatches.length > 0) {
      responseText += `We identified ${topMatches.length} matching holdings in our catalog:\n` +
        topMatches.map(p => `• ${p.title} (${p.city}) - Price: $${p.price?.toLocaleString()} USD // ${p.bedrooms} BHK (${p.area} sqft)`).join('\n');
    } else {
      responseText += `EstateX AI indexes prime assets across Monaco, New York, London, Dubai, Mumbai, and Ahmedabad. Let me know your target budget or city to tailor off-market recommendations!`;
    }

    return res.json({
      reply: responseText,
      recommendations: topMatches,
      disclaimer: disclaimer,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

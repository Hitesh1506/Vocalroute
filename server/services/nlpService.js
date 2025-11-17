const axios = require('axios');

class NLPService {
  constructor() {
    this.openaiApiKey = process.env.OPENAI_API_KEY;
    this.model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';
    this.enabled = process.env.ENABLE_AI_NLP === 'true';
  }

  async parseQuery(query) {
    if (!this.enabled || !this.openaiApiKey) {
      return this.fallbackParse(query);
    }

    try {
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: this.model,
        messages: [{
          role: 'system',
          content: `You are a transport query parser for Indian transport systems. Extract structured information from user queries and return JSON only.

Extract these fields:
- source: departure location
- destination: arrival location  
- transportType: "train", "bus", "metro", or "any"
- timePreference: "morning", "afternoon", "evening", "night", or "any"
- date: "today", "tomorrow", or specific date
- priority: "cheapest", "fastest", "comfort", or "any"
- queryType: "route", "status", "fare", "schedule"

Example: "What's the cheapest way to reach Delhi tomorrow morning?"
Response: {"source":"current_location","destination":"delhi","transportType":"any","timePreference":"morning","date":"tomorrow","priority":"cheapest","queryType":"route"}`
        }, {
          role: 'user',
          content: query
        }],
        max_tokens: 200,
        temperature: 0.1
      }, {
        headers: {
          'Authorization': `Bearer ${this.openaiApiKey}`,
          'Content-Type': 'application/json'
        }
      });

      const content = response.data.choices[0].message.content.trim();
      return JSON.parse(content);
    } catch (error) {
      console.error('OpenAI API error:', error.message);
      return this.fallbackParse(query);
    }
  }

  fallbackParse(query) {
    const lowerQuery = query.toLowerCase();
    
    // Extract locations
    const cities = ['delhi', 'mumbai', 'bangalore', 'chennai', 'kolkata', 'hyderabad', 'pune', 'jaipur', 'agra'];
    const source = cities.find(city => lowerQuery.includes(`from ${city}`)) || 'current_location';
    const destination = cities.find(city => lowerQuery.includes(`to ${city}`) || lowerQuery.includes(`reach ${city}`));
    
    // Extract transport type
    let transportType = 'any';
    if (lowerQuery.includes('train')) transportType = 'train';
    else if (lowerQuery.includes('bus')) transportType = 'bus';
    else if (lowerQuery.includes('metro')) transportType = 'metro';
    
    // Extract time preference
    let timePreference = 'any';
    if (lowerQuery.includes('morning')) timePreference = 'morning';
    else if (lowerQuery.includes('afternoon')) timePreference = 'afternoon';
    else if (lowerQuery.includes('evening')) timePreference = 'evening';
    else if (lowerQuery.includes('night')) timePreference = 'night';
    
    // Extract date
    let date = 'any';
    if (lowerQuery.includes('today')) date = 'today';
    else if (lowerQuery.includes('tomorrow')) date = 'tomorrow';
    
    // Extract priority
    let priority = 'any';
    if (lowerQuery.includes('cheapest') || lowerQuery.includes('cheap')) priority = 'cheapest';
    else if (lowerQuery.includes('fastest') || lowerQuery.includes('quick')) priority = 'fastest';
    else if (lowerQuery.includes('comfort')) priority = 'comfort';
    
    // Determine query type
    let queryType = 'route';
    if (lowerQuery.includes('status') || lowerQuery.includes('where is')) queryType = 'status';
    else if (lowerQuery.includes('fare') || lowerQuery.includes('cost') || lowerQuery.includes('price')) queryType = 'fare';
    else if (lowerQuery.includes('schedule') || lowerQuery.includes('timing')) queryType = 'schedule';
    
    return {
      source,
      destination,
      transportType,
      timePreference,
      date,
      priority,
      queryType
    };
  }

  generateResponse(parsedQuery, transportData) {
    const { source, destination, priority, timePreference, date } = parsedQuery;
    
    let response = `Found transport options`;
    
    if (destination) {
      response += ` to ${destination.charAt(0).toUpperCase() + destination.slice(1)}`;
    }
    
    if (date !== 'any') {
      response += ` for ${date}`;
    }
    
    if (timePreference !== 'any') {
      response += ` ${timePreference}`;
    }
    
    if (priority === 'cheapest') {
      response += ` - showing most affordable options`;
    } else if (priority === 'fastest') {
      response += ` - showing quickest routes`;
    }
    
    return response;
  }
}

module.exports = new NLPService();
class RouteRecommendationService {
  constructor() {
    this.weightings = {
      time: 0.4,
      fare: 0.3,
      comfort: 0.2,
      reliability: 0.1
    };
  }

  rankRoutes(routes, priority = 'balanced') {
    if (!routes || routes.length === 0) return [];

    const scoredRoutes = routes.map(route => ({
      ...route,
      score: this.calculateScore(route, priority),
      recommendation: this.getRecommendation(route)
    }));

    return scoredRoutes.sort((a, b) => b.score - a.score);
  }

  calculateScore(route, priority) {
    const timeScore = this.getTimeScore(route);
    const fareScore = this.getFareScore(route);
    const comfortScore = this.getComfortScore(route);
    const reliabilityScore = this.getReliabilityScore(route);

    switch (priority) {
      case 'fastest':
        return timeScore * 0.7 + fareScore * 0.1 + comfortScore * 0.1 + reliabilityScore * 0.1;
      case 'cheapest':
        return fareScore * 0.7 + timeScore * 0.1 + comfortScore * 0.1 + reliabilityScore * 0.1;
      case 'comfort':
        return comfortScore * 0.5 + timeScore * 0.2 + fareScore * 0.2 + reliabilityScore * 0.1;
      default:
        return timeScore * this.weightings.time + 
               fareScore * this.weightings.fare + 
               comfortScore * this.weightings.comfort + 
               reliabilityScore * this.weightings.reliability;
    }
  }

  getTimeScore(route) {
    if (!route.schedules || route.schedules.length === 0) return 0;
    
    const avgDuration = route.schedules.reduce((sum, schedule) => {
      const duration = this.parseDuration(schedule.duration);
      return sum + duration;
    }, 0) / route.schedules.length;

    // Score inversely proportional to duration (shorter = higher score)
    return Math.max(0, 100 - (avgDuration / 60) * 10); // Normalize to 0-100
  }

  getFareScore(route) {
    if (!route.schedules || route.schedules.length === 0) return 0;
    
    const avgFare = route.schedules.reduce((sum, schedule) => {
      const fare = this.parseFare(schedule.fare);
      return sum + fare;
    }, 0) / route.schedules.length;

    // Score inversely proportional to fare (cheaper = higher score)
    return Math.max(0, 100 - (avgFare / 50)); // Normalize to 0-100
  }

  getComfortScore(route) {
    const comfortLevels = {
      'train': { 'sleeper': 40, '3ac': 70, '2ac': 85, '1ac': 95 },
      'bus': { 'ordinary': 30, 'deluxe': 50, 'ac': 70, 'volvo': 85 },
      'metro': { 'standard': 60, 'first_class': 80 }
    };

    const transportType = route.from ? 'train' : 'bus'; // Simple heuristic
    return comfortLevels[transportType]?.['ac'] || 60;
  }

  getReliabilityScore(route) {
    // Mock reliability based on transport type
    const reliabilityMap = {
      'train': 75,
      'metro': 90,
      'bus': 65
    };
    
    const transportType = route.from ? 'train' : 'bus';
    return reliabilityMap[transportType] || 70;
  }

  parseDuration(durationStr) {
    if (!durationStr) return 0;
    const match = durationStr.match(/(\d+)h?\s*(\d+)?m?/);
    if (!match) return 0;
    
    const hours = parseInt(match[1]) || 0;
    const minutes = parseInt(match[2]) || 0;
    return hours * 60 + minutes;
  }

  parseFare(fareStr) {
    if (!fareStr) return 0;
    const match = fareStr.match(/₹?(\d+)/);
    return match ? parseInt(match[1]) : 0;
  }

  getRecommendation(route) {
    const timeScore = this.getTimeScore(route);
    const fareScore = this.getFareScore(route);
    
    if (timeScore > 80 && fareScore > 70) return 'Best Overall';
    if (timeScore > 85) return 'Fastest Route';
    if (fareScore > 85) return 'Most Economical';
    if (timeScore > 70) return 'Quick Option';
    if (fareScore > 70) return 'Budget Friendly';
    return 'Good Option';
  }

  generateMultiModalRoutes(source, destination) {
    // Generate combinations of different transport modes
    const routes = [];
    
    // Direct routes
    routes.push({
      id: 'train_direct',
      type: 'train',
      from: source,
      to: destination,
      schedules: [{
        time: '14:30',
        duration: '4h 30m',
        fare: '₹850',
        trainName: 'Express Train',
        operator: 'Indian Railways'
      }],
      directRoute: true
    });

    routes.push({
      id: 'bus_direct',
      type: 'bus',
      from: source,
      to: destination,
      schedules: [{
        time: '15:00',
        duration: '6h 15m',
        fare: '₹450',
        operator: 'State Transport'
      }],
      directRoute: true
    });

    // Multi-modal route (if applicable)
    if (source !== destination) {
      routes.push({
        id: 'multimodal',
        type: 'multimodal',
        from: source,
        to: destination,
        schedules: [{
          time: '13:45',
          duration: '5h 20m',
          fare: '₹650',
          operator: 'Metro + Bus',
          segments: [
            { mode: 'metro', duration: '45m', fare: '₹60' },
            { mode: 'bus', duration: '4h 35m', fare: '₹590' }
          ]
        }],
        multiModal: true
      });
    }

    return routes;
  }
}

module.exports = new RouteRecommendationService();
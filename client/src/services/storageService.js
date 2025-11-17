// Local Storage Service for Favorites and Recent Searches
class StorageService {
  constructor() {
    this.FAVORITES_KEY = 'vocalroute_favorites';
    this.RECENT_KEY = 'vocalroute_recent';
    this.MAX_RECENT = 10;
  }

  // Favorites Management
  getFavorites() {
    try {
      return JSON.parse(localStorage.getItem(this.FAVORITES_KEY)) || [];
    } catch {
      return [];
    }
  }

  addFavorite(route) {
    const favorites = this.getFavorites();
    const routeKey = `${route.from}-${route.to}-${route.mode}`;
    
    if (!favorites.find(f => f.key === routeKey)) {
      favorites.push({
        key: routeKey,
        from: route.from,
        to: route.to,
        mode: route.mode,
        savedAt: new Date().toISOString(),
        nickname: route.nickname || `${route.from} to ${route.to}`
      });
      localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favorites));
    }
  }

  removeFavorite(routeKey) {
    const favorites = this.getFavorites().filter(f => f.key !== routeKey);
    localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favorites));
  }

  // Recent Searches Management
  getRecentSearches() {
    try {
      return JSON.parse(localStorage.getItem(this.RECENT_KEY)) || [];
    } catch {
      return [];
    }
  }

  addRecentSearch(query, results) {
    const recent = this.getRecentSearches();
    const searchItem = {
      query,
      timestamp: new Date().toISOString(),
      resultCount: results?.length || 0
    };

    // Remove duplicate and add to front
    const filtered = recent.filter(r => r.query !== query);
    filtered.unshift(searchItem);

    // Keep only MAX_RECENT items
    const trimmed = filtered.slice(0, this.MAX_RECENT);
    localStorage.setItem(this.RECENT_KEY, JSON.stringify(trimmed));
  }

  clearRecentSearches() {
    localStorage.removeItem(this.RECENT_KEY);
  }
}

export default new StorageService();
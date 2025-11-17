import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import storageService from '../services/storageService';
import notificationService from '../services/notificationService';
import './EnquiryPage.css';

const EnquiryPage = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [serverStatus, setServerStatus] = useState('checking...');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastResponse, setLastResponse] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [nearbyStations, setNearbyStations] = useState([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en-IN');
  const [detectedLanguage, setDetectedLanguage] = useState('en-IN');
  const [queryContext, setQueryContext] = useState(null);
  const [lastQuery, setLastQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showRecent, setShowRecent] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);
  
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setQuery(transcript);
      // Auto-detect language from transcript
      const detected = detectLanguage(transcript);
      if (detected !== detectedLanguage) {
        setDetectedLanguage(detected);
      }
    }
  }, [transcript, detectedLanguage]);

  // Text-to-Speech function with language support
  const speakText = (text, language = null) => {
    if ('speechSynthesis' in window) {
      // Stop any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language || detectedLanguage || currentLanguage;
      utterance.rate = 0.9;
      utterance.pitch = 1;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    }
  };

  // Generate speech text from results
  const generateSpeechText = (resultsData) => {
    if (!resultsData || !resultsData.data || resultsData.data.length === 0) {
      return resultsData.response || 'No information found';
    }

    const item = resultsData.data[0];
    let speechText = resultsData.response + '. ';

    if (item.type === 'train') {
      speechText += `${item.trainName} train number ${item.trainNumber} is currently at ${item.currentLocation}. Status: ${item.currentStatus}. Delay: ${item.delay}.`;
    } else if (item.type === 'metro') {
      speechText += `${item.lineName} metro line. Next train in ${item.nextTrain}. Status: ${item.currentStatus}.`;
    } else if (item.type === 'bus') {
      speechText += `Bus number ${item.busNumber}. Next bus in ${item.nextBus}. Status: ${item.currentStatus}.`;
    } else {
      speechText += item.message || 'General transport information available.';
    }

    return speechText;
  };

  useEffect(() => {
    checkServerHealth();
    detectLocation();
    loadStoredData();
    initNotifications();
  }, []);

  // Initialize notifications
  const initNotifications = async () => {
    const permission = await notificationService.requestPermission();
    setNotificationsEnabled(permission);
  };

  // Load favorites and recent searches
  const loadStoredData = () => {
    setFavorites(storageService.getFavorites());
    setRecentSearches(storageService.getRecentSearches());
  };

  // Detect user location
  const detectLocation = async () => {
    setLocationLoading(true);
    
    // Try geolocation API first
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await getNearbyStations(latitude, longitude);
        },
        async (error) => {
          console.log('Geolocation failed, trying IP location:', error.message);
          await getIPLocation();
        },
        { timeout: 10000, enableHighAccuracy: false }
      );
    } else {
      await getIPLocation();
    }
  };

  // Get location from IP
  const getIPLocation = async () => {
    try {
      const response = await axios.get('/api/location');
      setUserLocation(response.data.location);
      setNearbyStations(response.data.nearbyStations);
    } catch (error) {
      console.error('IP location failed:', error);
    }
    setLocationLoading(false);
  };

  // Get nearby stations from coordinates
  const getNearbyStations = async (lat, lon) => {
    try {
      const response = await axios.post('/api/nearby', { lat, lon });
      setUserLocation({
        city: response.data.city,
        lat,
        lon,
        source: 'gps'
      });
      setNearbyStations(response.data.nearbyStations);
    } catch (error) {
      console.error('Nearby stations failed:', error);
      await getIPLocation();
    }
    setLocationLoading(false);
  };

  // Use nearby station in query
  const selectNearbyStation = (stationName) => {
    setQuery(`Next bus from ${stationName}`);
  };

  const checkServerHealth = async () => {
    try {
      const response = await axios.get('/api/health');
      setServerStatus('connected');
    } catch (error) {
      setServerStatus('disconnected');
    }
  };

  // Quick command processing
  const processQuickCommand = (command) => {
    const lowerCommand = command.toLowerCase();
    
    // Show favorites command
    if (lowerCommand.includes('show my saved routes') || lowerCommand.includes('show favorites') ||
        lowerCommand.includes('मेरे सेव किए गए रूट') || lowerCommand.includes('पसंदीदा दिखाएं')) {
      showSavedRoutes();
      return true;
    }
    
    // Show recent searches
    if (lowerCommand.includes('show recent') || lowerCommand.includes('recent searches') ||
        lowerCommand.includes('हाल की खोज') || lowerCommand.includes('पिछली खोज')) {
      showRecentSearches();
      return true;
    }
    
    // Repeat command
    if (lowerCommand.includes('repeat') || lowerCommand.includes('दोहराएं')) {
      if (lastResponse) {
        speakText(lastResponse, detectedLanguage);
        return true;
      }
    }
    
    // Clear screen command
    if (lowerCommand.includes('clear screen') || lowerCommand.includes('clear') || 
        lowerCommand.includes('साफ करें') || lowerCommand.includes('क्लियर')) {
      clearScreen();
      return true;
    }
    
    // New search command
    if (lowerCommand.includes('new search') || lowerCommand.includes('नई खोज') || 
        lowerCommand.includes('fresh start') || lowerCommand.includes('start over')) {
      newSearch();
      return true;
    }
    
    return false;
  };

  // Clear screen function
  const clearScreen = () => {
    setResults(null);
    setQuery('');
    resetTranscript();
    if (isSpeaking) {
      stopSpeaking();
    }
  };

  // New search function
  const newSearch = () => {
    clearScreen();
    setQueryContext(null);
    setLastQuery('');
    setLastResponse('');
  };

  // Show saved routes
  const showSavedRoutes = () => {
    setShowFavorites(true);
    setShowRecent(false);
    const count = favorites.length;
    const message = currentLanguage === 'hi-IN' ? 
      `आपके पास ${count} सेव किए गए रूट हैं` :
      `You have ${count} saved routes`;
    speakText(message, currentLanguage);
  };

  // Show recent searches
  const showRecentSearches = () => {
    setShowRecent(true);
    setShowFavorites(false);
    const count = recentSearches.length;
    const message = currentLanguage === 'hi-IN' ? 
      `आपकी ${count} हाल की खोजें हैं` :
      `You have ${count} recent searches`;
    speakText(message, currentLanguage);
  };

  // Add to favorites
  const addToFavorites = (route) => {
    storageService.addFavorite(route);
    loadStoredData();
    const message = currentLanguage === 'hi-IN' ? 
      'रूट सेव कर दिया गया' :
      'Route saved to favorites';
    speakText(message, currentLanguage);
  };

  // Remove from favorites
  const removeFromFavorites = (routeKey) => {
    storageService.removeFavorite(routeKey);
    loadStoredData();
  };

  // Use favorite route
  const selectFavoriteRoute = (favorite) => {
    const query = `${favorite.from} to ${favorite.to} by ${favorite.mode}`;
    setQuery(query);
    setShowFavorites(false);
    handleSubmit({ preventDefault: () => {} });
  };

  // Use recent search
  const selectRecentSearch = (recent) => {
    setQuery(recent.query);
    setShowRecent(false);
    handleSubmit({ preventDefault: () => {} });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    // Check for quick commands first
    if (processQuickCommand(query)) {
      setQuery('');
      return;
    }

    setLoading(true);
    setLastQuery(query);
    
    try {
      const response = await axios.post('/api/query', { 
        query, 
        context: queryContext 
      });
      setResults(response.data);
      
      // Store context from successful queries
      if (response.data.context) {
        setQueryContext(response.data.context);
      }
      
      // Add to recent searches
      storageService.addRecentSearch(query, response.data.data);
      loadStoredData();
      
      // Generate and speak the response
      const speechText = generateSpeechText(response.data);
      setLastResponse(speechText);
      speakText(speechText, detectedLanguage);
      
      // Check for delay notifications
      if (response.data.data && response.data.data[0]) {
        const item = response.data.data[0];
        if (item.delay && item.delay !== '0 min' && notificationsEnabled) {
          notificationService.notifyDelay({
            name: item.trainName || item.lineName || `Bus ${item.busNumber}`,
            type: item.type
          }, item.delay);
        }
      }
    } catch (error) {
      console.error('API Error:', error);
      const errorResult = {
        error: 'Failed to connect to server',
        message: error.message
      };
      setResults(errorResult);
      
      // Speak error message
      const errorText = currentLanguage === 'hi-IN' ? 
        'माफ़ करें, सर्वर से कनेक्ट नहीं हो सका। कृपया फिर से कोशिश करें।' :
        'Sorry, I could not connect to the server. Please try again.';
      setLastResponse(errorText);
      speakText(errorText, currentLanguage);
    }
    setLoading(false);
  };

  const replayVoice = () => {
    if (lastResponse) {
      speakText(lastResponse, detectedLanguage);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const quickQuery = (searchQuery) => {
    setQuery(searchQuery);
    handleSubmit({ preventDefault: () => {} });
  };

  const startListening = () => {
    resetTranscript();
    SpeechRecognition.startListening({ 
      continuous: true, 
      language: currentLanguage 
    });
  };

  // Language detection based on transcript
  const detectLanguage = (text) => {
    const hindiPattern = /[\u0900-\u097F]/; // Devanagari script
    const hindiWords = ['ट्रेन', 'बस', 'मेट्रो', 'स्टेशन', 'किराया', 'समय', 'कहाँ', 'कब', 'से', 'तक'];
    
    if (hindiPattern.test(text) || hindiWords.some(word => text.includes(word))) {
      return 'hi-IN';
    }
    return 'en-IN';
  };

  // Switch language
  const switchLanguage = (lang) => {
    setCurrentLanguage(lang);
    if (listening) {
      stopListening();
      setTimeout(() => {
        SpeechRecognition.startListening({ 
          continuous: true, 
          language: lang 
        });
      }, 100);
    }
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
  };

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="enquiry-page">
        <div className="error">
          <h3>❌ Browser doesn't support speech recognition</h3>
          <p>Please use Chrome, Edge, or Safari for voice features.</p>
        </div>
      </div>
    );
  }

  if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported');
  }

  return (
    <div className="enquiry-page">
      <div className="enquiry-header">
        <h1>🇮🇳 VocalRoute</h1>
        <p>Voice Transport Assistant</p>
        
        <div className="status-info">
          <div className="server-status">
            Server: <span className={`status-${serverStatus}`}>{serverStatus}</span>
          </div>
          {userLocation && (
            <div className="location-status">
              📍 <span className="location-text">{userLocation.city}</span> 
              <span className="location-source">({userLocation.source})</span>
            </div>
          )}
          <div className="language-status">
            🌐 <span className="language-text">{currentLanguage === 'en-IN' ? 'English' : 'हिंदी'}</span>
            {detectedLanguage !== currentLanguage && (
              <span className="detected-lang"> (detected: {detectedLanguage === 'hi-IN' ? 'हिंदी' : 'English'})</span>
            )}
          </div>
        </div>
      </div>

      <div className="enquiry-content">
        <form onSubmit={handleSubmit} className="query-form">
          <div className="input-container">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={currentLanguage === 'hi-IN' ? 'अपना परिवहन प्रश्न लिखें या आवाज़ का उपयोग करें...' : 'Enter your transport query or use voice...'}
              className="query-input"
            />
            <button
              type="button"
              onClick={listening ? stopListening : startListening}
              className={`mic-button ${listening ? 'listening' : ''}`}
            >
              {listening ? '🔴' : '🎤'}
            </button>
          </div>
          <button 
            type="submit" 
            disabled={loading} 
            className="query-button"
          >
            {loading ? '🔄 Searching...' : '🔍 Search'}
          </button>
        </form>

        {listening && (
          <div className="voice-status">
            <div className="wave-bars">
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
              <div className="wave-bar"></div>
            </div>
            <p>{currentLanguage === 'hi-IN' ? 'सुन रहा हूँ... अपना परिवहन प्रश्न बोलें' : 'Listening... Speak your transport query'}</p>
          </div>
        )}

        {transcript && (
          <div className="transcript">
            <div>
              <span>{currentLanguage === 'hi-IN' ? 'पहचाना गया:' : 'Recognized:'}</span>
              <p>{transcript}</p>
            </div>
            <button onClick={resetTranscript} className="clear-btn">
              {currentLanguage === 'hi-IN' ? 'साफ़ करें' : 'Clear'}
            </button>
          </div>
        )}

        <div className="language-controls">
          <button 
            onClick={() => switchLanguage('en-IN')} 
            className={`lang-btn ${currentLanguage === 'en-IN' ? 'active' : ''}`}
          >
            🇬🇧 English
          </button>
          <button 
            onClick={() => switchLanguage('hi-IN')} 
            className={`lang-btn ${currentLanguage === 'hi-IN' ? 'active' : ''}`}
          >
            🇮🇳 हिंदी
          </button>
        </div>

        {queryContext && (
          <div className="context-info">
            <span className="context-label">
              {currentLanguage === 'hi-IN' ? '🧠 संदर्भ:' : '🧠 Context:'}
            </span>
            <span className="context-text">
              {queryContext.source && queryContext.destination ? 
                `${queryContext.source} → ${queryContext.destination}` : 
                queryContext.lastQuery
              }
            </span>
            <button 
              onClick={() => setQueryContext(null)} 
              className="clear-context-btn"
              title={currentLanguage === 'hi-IN' ? 'संदर्भ साफ़ करें' : 'Clear context'}
            >
              ✕
            </button>
          </div>
        )}

        <div className="quick-buttons">
          <button onClick={() => quickQuery(currentLanguage === 'hi-IN' ? 'ट्रेन स्टेटस 12001' : 'train status 12001')} className="quick-btn">
            🔴 {currentLanguage === 'hi-IN' ? 'ट्रेन स्टेटस' : 'Train Status'}
          </button>
          <button onClick={() => quickQuery(currentLanguage === 'hi-IN' ? 'बस स्टेटस DL1PC1234' : 'bus status DL1PC1234')} className="quick-btn">
            🔴 {currentLanguage === 'hi-IN' ? 'बस स्टेटस' : 'Bus Status'}
          </button>
          <button onClick={() => quickQuery(currentLanguage === 'hi-IN' ? 'ट्रेन 12951 कहाँ है' : 'where is train 12951')} className="quick-btn">
            📍 {currentLanguage === 'hi-IN' ? 'लाइव लोकेशन' : 'Live Location'}
          </button>
          {queryContext && (
            <button onClick={() => quickQuery(currentLanguage === 'hi-IN' ? 'रात में क्या?' : 'what about at night?')} className="quick-btn context-btn">
              🌙 {currentLanguage === 'hi-IN' ? 'रात में?' : 'At Night?'}
            </button>
          )}
        </div>

        <div className="quick-commands">
          <h4>{currentLanguage === 'hi-IN' ? '⚡ त्वरित कमांड' : '⚡ Quick Commands'}</h4>
          <div className="command-buttons">
            <button onClick={() => processQuickCommand('repeat')} className="command-btn" disabled={!lastResponse}>
              🔄 {currentLanguage === 'hi-IN' ? 'दोहराएं' : 'Repeat'}
            </button>
            <button onClick={() => processQuickCommand('clear screen')} className="command-btn">
              🗑️ {currentLanguage === 'hi-IN' ? 'साफ करें' : 'Clear'}
            </button>
            <button onClick={() => processQuickCommand('new search')} className="command-btn">
              🆕 {currentLanguage === 'hi-IN' ? 'नई खोज' : 'New Search'}
            </button>
            <button onClick={() => processQuickCommand('show my saved routes')} className="command-btn">
              ⭐ {currentLanguage === 'hi-IN' ? 'सेव किए गए' : 'Saved Routes'}
            </button>
            <button onClick={() => processQuickCommand('show recent')} className="command-btn">
              🕒 {currentLanguage === 'hi-IN' ? 'हाल की खोज' : 'Recent'}
            </button>
            <button onClick={() => setShowNotificationSettings(true)} className="command-btn">
              🔔 {currentLanguage === 'hi-IN' ? 'अलर्ट सेटिंग' : 'Alerts'}
            </button>
          </div>
        </div>

        {showFavorites && (
          <div className="favorites-section">
            <div className="section-header">
              <h3>⭐ Saved Routes</h3>
              <button onClick={() => setShowFavorites(false)} className="close-btn">✕</button>
            </div>
            {favorites.length === 0 ? (
              <div className="empty-state">
                <p>{currentLanguage === 'hi-IN' ? 'कोई सेव किए गए रूट नहीं' : 'No saved routes yet'}</p>
              </div>
            ) : (
              <div className="favorites-grid">
                {favorites.map((fav, index) => (
                  <div key={index} className="favorite-item">
                    <div className="favorite-info" onClick={() => selectFavoriteRoute(fav)}>
                      <div className="favorite-route">{fav.nickname}</div>
                      <div className="favorite-details">{fav.from} → {fav.to}</div>
                      <div className="favorite-mode">{fav.mode}</div>
                    </div>
                    <button 
                      onClick={() => removeFromFavorites(fav.key)} 
                      className="remove-fav-btn"
                      title="Remove from favorites"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {showRecent && (
          <div className="recent-section">
            <div className="section-header">
              <h3>🕒 Recent Searches</h3>
              <button onClick={() => setShowRecent(false)} className="close-btn">✕</button>
            </div>
            {recentSearches.length === 0 ? (
              <div className="empty-state">
                <p>{currentLanguage === 'hi-IN' ? 'कोई हाल की खोज नहीं' : 'No recent searches'}</p>
              </div>
            ) : (
              <div className="recent-grid">
                {recentSearches.map((recent, index) => (
                  <div key={index} className="recent-item" onClick={() => selectRecentSearch(recent)}>
                    <div className="recent-query">{recent.query}</div>
                    <div className="recent-time">
                      {new Date(recent.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {showNotificationSettings && (
          <div className="notification-settings">
            <div className="section-header">
              <h3>🔔 Notification Settings</h3>
              <button onClick={() => setShowNotificationSettings(false)} className="close-btn">✕</button>
            </div>
            <div className="settings-content">
              <div className="setting-item">
                <label className="setting-label">
                  <input 
                    type="checkbox" 
                    checked={notificationsEnabled}
                    onChange={(e) => setNotificationsEnabled(e.target.checked)}
                  />
                  {currentLanguage === 'hi-IN' ? 'ब्राउज़र नोटिफिकेशन सक्षम करें' : 'Enable Browser Notifications'}
                </label>
              </div>
              <div className="setting-item">
                <label className="setting-label">
                  {currentLanguage === 'hi-IN' ? 'ईमेल अलर्ट के लिए:' : 'For Email Alerts:'}
                </label>
                <input 
                  type="email" 
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder={currentLanguage === 'hi-IN' ? 'आपका ईमेल पता' : 'Your email address'}
                  className="email-input"
                />
              </div>
              <div className="notification-types">
                <h4>{currentLanguage === 'hi-IN' ? 'अलर्ट प्रकार:' : 'Alert Types:'}</h4>
                <div className="alert-options">
                  <div className="alert-option">
                    🚨 {currentLanguage === 'hi-IN' ? 'ट्रांसपोर्ट देरी' : 'Transport Delays'}
                  </div>
                  <div className="alert-option">
                    ✅ {currentLanguage === 'hi-IN' ? 'रूट उपलब्ध' : 'Route Available'}
                  </div>
                  <div className="alert-option">
                    🔄 {currentLanguage === 'hi-IN' ? 'सेव की गई खोज अपडेट' : 'Saved Search Updates'}
                  </div>
                </div>
              </div>
              {userEmail && (
                <button 
                  onClick={() => {
                    // Subscribe to email notifications
                    axios.post('/api/notifications/subscribe', {
                      email: userEmail,
                      preferences: { delays: true, routes: true, updates: true }
                    }).then(() => {
                      const message = currentLanguage === 'hi-IN' ? 
                        'ईमेल अलर्ट सक्रिय कर दिए गए' :
                        'Email alerts activated';
                      speakText(message, currentLanguage);
                    });
                  }}
                  className="subscribe-btn"
                >
                  {currentLanguage === 'hi-IN' ? 'ईमेल अलर्ट सक्रिय करें' : 'Activate Email Alerts'}
                </button>
              )}
            </div>
          </div>
        )}

        {nearbyStations.length > 0 && (
          <div className="nearby-stations">
            <h3>🎯 Nearby Stations</h3>
            <div className="stations-grid">
              {nearbyStations.map((station, index) => (
                <button 
                  key={index} 
                  onClick={() => selectNearbyStation(station.name)}
                  className="station-btn"
                >
                  <div className="station-icon">
                    {station.type === 'train' ? '🚂' : 
                     station.type === 'metro' ? '🚇' : '🚌'}
                  </div>
                  <div className="station-info">
                    <div className="station-name">{station.name}</div>
                    <div className="station-distance">{station.distance}</div>
                  </div>
                </button>
              ))}
            </div>
            {locationLoading && (
              <div className="location-loading">
                📍 Detecting your location...
              </div>
            )}
          </div>
        )}

        {results && (
          <div className="results-section">
            {results.error ? (
              <div className="error-card">
                <div className="error-icon">❌</div>
                <h3>Connection Error</h3>
                <p>{results.message}</p>
              </div>
            ) : (
              <div className="results-container">
                <div className="results-header">
                  <div className="query-display">
                    <span className="query-label">Your Query:</span>
                    <span className="query-text">"{results.query}"</span>
                  </div>
                  <div className="voice-controls">
                    <button 
                      onClick={replayVoice} 
                      className="voice-btn replay-btn"
                      disabled={!lastResponse}
                    >
                      🔊 Replay
                    </button>
                    {isSpeaking && (
                      <button 
                        onClick={stopSpeaking} 
                        className="voice-btn stop-btn"
                      >
                        🔇 Stop
                      </button>
                    )}
                  </div>
                </div>
                
                {isSpeaking && (
                  <div className="speaking-indicator">
                    <span>🔊 Speaking...</span>
                  </div>
                )}
                
                <div className="response-text">
                  <span className="response-icon">✅</span>
                  {results.response}
                </div>
                
                {results.data && results.data.map((item, index) => (
                  <div key={index} className={`transport-card ${item.type}-card`}>
                    <div className="card-compact">
                      <div className="transport-icon-large">
                        {item.type === 'train' ? '🚂' : 
                         item.type === 'metro' ? '🚇' : 
                         item.type === 'bus' ? '🚌' : 'ℹ️'}
                        {item.aiParsed && (
                          <div className="ai-badge">🤖</div>
                        )}
                      </div>
                      <div className="card-main-info">
                        <div className="route-display">
                          {item.route ? (
                            item.route
                          ) : (
                            <span>{item.trainName || item.lineName || `Bus ${item.busNumber}` || 'Transport'}</span>
                          )}
                        </div>
                        <div className="transport-details">
                          {item.departureTime && (
                            <div className="detail-item">
                              🕐 <span className="detail-value">{item.departureTime}</span>
                            </div>
                          )}
                          {item.delay && (
                            <div className="detail-item">
                              ⏱️ <span className="detail-value">{item.delay}</span>
                            </div>
                          )}
                          {item.fare && (
                            <div className="detail-item">
                              💰 <span className="detail-value fare-highlight">{item.fare}</span>
                            </div>
                          )}
                          {item.make && (
                            <div className="detail-item">
                              🏭 <span className="detail-value">{item.make}</span>
                            </div>
                          )}
                          {item.model && (
                            <div className="detail-item">
                              🚗 <span className="detail-value">{item.model}</span>
                            </div>
                          )}
                          {item.engineType && (
                            <div className="detail-item">
                              ⚙️ <span className="detail-value">{item.engineType}</span>
                            </div>
                          )}
                        </div>
                        {item.currentStatus && (
                          <div className={`status-badge ${
                            item.currentStatus.toLowerCase().includes('on time') || item.delay === '0 min' ? 'status-ontime' :
                            item.currentStatus.toLowerCase().includes('delay') || item.delay !== '0 min' ? 'status-delayed' :
                            'status-ontime'
                          }`}>
                            {item.currentStatus}
                          </div>
                        )}
                        {item.recommendation && (
                          <div className="recommendation-badge">
                            ⭐ {item.recommendation}
                          </div>
                        )}
                      </div>
                      <div className="card-actions">
                        <button 
                          onClick={() => addToFavorites({
                            from: item.from || queryContext?.source || 'Unknown',
                            to: item.to || queryContext?.destination || 'Unknown',
                            mode: item.type || 'transport',
                            nickname: item.trainName || item.lineName || `${item.type} route`
                          })}
                          className="save-btn"
                          title="Save to favorites"
                        >
                          💾
                        </button>
                        {notificationsEnabled && (
                          <button 
                            onClick={() => {
                              // Set up route monitoring
                              if (item.type === 'route') {
                                notificationService.notifyRouteAvailable({
                                  from: item.source || 'Source',
                                  to: item.destination || 'Destination'
                                });
                              }
                            }}
                            className="notify-btn"
                            title="Get notifications for this route"
                          >
                            🔔
                          </button>
                        )}
                      </div>
                    </div>
                    {item.rankedRoutes && item.rankedRoutes.length > 1 && (
                      <div className="route-alternatives">
                        <h4>🔄 Alternative Routes</h4>
                        <div className="alternatives-grid">
                          {item.rankedRoutes.slice(1).map((alt, i) => (
                            <div key={i} className="alternative-route">
                              <div className="alt-type">{alt.type.toUpperCase()}</div>
                              <div className="alt-details">
                                <span>⏱️ {alt.duration}</span>
                                <span>💰 {alt.fare}</span>
                              </div>
                              <div className="alt-recommendation">{alt.recommendation}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {item.message && (
                      <div style={{ padding: '0 20px 20px', color: 'rgba(255,255,255,0.8)', textAlign: 'center' }}>
                        {item.message}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default EnquiryPage;
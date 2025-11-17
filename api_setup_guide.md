# 🔗 Real-Time API Integration Guide

## 🚀 How to Get Live Transport Data

### 🚂 **Railway APIs**

#### 1. **Indian Railway API**
- **Website**: https://indianrailapi.com/
- **Features**: Live train status, PNR status, train schedules
- **Cost**: ₹500-2000/month
- **Setup**: Register → Get API key → Add to `.env`

#### 2. **RailwayAPI.com**
- **Website**: https://railwayapi.com/
- **Features**: Train running status, seat availability
- **Cost**: Free tier available
- **Setup**: Sign up → Get API key

#### 3. **ConfirmTkt API**
- **Website**: https://www.confirmtkt.com/api-services
- **Features**: Live tracking, PNR prediction
- **Cost**: Pay per use
- **Setup**: Business account required

### 🚇 **Metro APIs**

#### 1. **Delhi Metro**
- **API**: https://otd.delhi.gov.in/
- **Features**: Real-time vehicle positions
- **Cost**: Free for developers
- **Format**: GTFS Realtime

#### 2. **Mumbai Metro**
- **API**: Contact MMRDA
- **Features**: Line status, schedules
- **Cost**: On request

#### 3. **Bangalore Metro (BMRCL)**
- **API**: https://www.bmrcl.com/
- **Features**: Train timings, disruptions
- **Cost**: Free

### 🚌 **Bus APIs**

#### 1. **RedBus API**
- **Website**: https://www.redbus.in/api
- **Features**: Bus search, booking, tracking
- **Cost**: Revenue sharing model
- **Setup**: Partner program

#### 2. **State Transport APIs**
- **KSRTC**: https://www.ksrtc.in/
- **MSRTC**: https://msrtc.maharashtra.gov.in/
- **TNSTC**: Contact respective corporations

#### 3. **Google Transit API**
- **API**: Google Maps Platform
- **Features**: Multi-modal transport
- **Cost**: Pay per request
- **Setup**: Google Cloud account

## 🛠️ **Setup Instructions**

### Step 1: Get API Keys
```bash
# 1. Register on API provider websites
# 2. Get your API keys
# 3. Add to .env file

RAILWAY_API_KEY=your_actual_key_here
REDBUS_API_KEY=your_redbus_key
DELHI_METRO_API_KEY=your_metro_key
```

### Step 2: Install Dependencies
```bash
npm install axios dotenv node-cron
```

### Step 3: Start Live Server
```bash
node live_server.js
```

## 📡 **API Integration Status**

### ✅ **Currently Working**
- Local database fallback
- Simulated live locations
- Real-time response format

### 🔄 **Ready for Integration**
- Railway API endpoints configured
- Metro API structure ready
- Bus API handlers prepared

### 🎯 **Next Steps**
1. **Get API Keys** from providers
2. **Update .env** with real keys
3. **Test endpoints** individually
4. **Enable live mode** in production

## 💡 **Free Alternatives**

### 1. **Web Scraping**
- IRCTC website scraping
- Metro websites
- Limited but free

### 2. **GTFS Data**
- Static schedules
- Open data portals
- Good for route info

### 3. **Crowd-sourced Data**
- User reports
- Social media feeds
- Community updates

## 🔧 **Testing Live APIs**

```bash
# Test railway API
curl "http://localhost:3000/api/live/train/12001"

# Test metro API  
curl "http://localhost:3000/api/live/metro/delhi"

# Test bus API
curl "http://localhost:3000/api/live/bus/mumbai-pune"
```

## 📊 **API Response Format**

```json
{
  "success": true,
  "data": {
    "trainNumber": "12001",
    "trainName": "Shatabdi Express",
    "currentLocation": "Kanpur Central",
    "currentStatus": "Running Late",
    "delay": "15 min",
    "source": "Live Railway API",
    "isLive": true,
    "lastUpdated": "2024-01-15T10:30:00Z"
  },
  "apiStatus": {
    "provider": "IndianRailwayAPI",
    "responseTime": "1.2s",
    "dataFreshness": "30s"
  }
}
```

## 🚀 **Production Deployment**

1. **Get production API keys**
2. **Set up monitoring**
3. **Configure rate limiting**
4. **Enable caching**
5. **Set up fallbacks**

**Ready to integrate real APIs! 🔗**
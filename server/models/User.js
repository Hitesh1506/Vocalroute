const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String },
  googleId: { type: String },
  name: { type: String, required: true },
  avatar: { type: String },
  preferences: {
    language: { type: String, default: 'en-IN' },
    notifications: {
      browser: { type: Boolean, default: true },
      email: { type: Boolean, default: false },
      delays: { type: Boolean, default: true },
      routes: { type: Boolean, default: true },
      updates: { type: Boolean, default: true }
    },
    favorites: [{ 
      from: String, 
      to: String, 
      mode: String, 
      nickname: String,
      savedAt: { type: Date, default: Date.now }
    }],
    recentSearches: [{
      query: String,
      timestamp: { type: Date, default: Date.now }
    }]
  }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
import mongoose from 'mongoose';

const { Schema } = mongoose;
const define = (name, schema) => mongoose.models[name] || mongoose.model(name, schema);

export const Admin = define('Admin', new Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 200 },
  passwordHash: { type: String, required: true, select: false },
  // Raised on every password reset, which ends all sessions issued before it.
  sessionVersion: { type: Number, default: 0 },
}, { timestamps: true }));

/* Signed out session ids. MongoDB removes them once the token would have expired anyway. */
export const RevokedSession = define('RevokedSession', new Schema({
  _id: String,
  expiresAt: { type: Date, required: true, expires: 0 },
}));

/* Attempt counters, kept in the database so limits hold across restarts and server instances. */
export const RateLimit = define('RateLimit', new Schema({
  _id: String,
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true, expires: 0 },
}));

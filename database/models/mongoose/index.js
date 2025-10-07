/**
 * Mongoose Models Index
 * Export tất cả models để dễ import
 */

const Hospital = require('./Hospital.model');
const User = require('./User.model');
const Device = require('./Device.model');
const WorkHistory = require('./WorkHistory.model');
const DevTask = require('./DevTask.model');

module.exports = {
  Hospital,
  User,
  Device,
  WorkHistory,
  DevTask
};
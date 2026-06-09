const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const Owner = require('../models/Owner');
const config = require('../config');

const seed = async () => {
  await mongoose.connect(config.mongodbUri, { useNewUrlParser: true, useUnifiedTopology: true });
  const existing = await Owner.findOne({ phoneNumber: '9999999999' });
  if (existing) {
    console.log('Owner already exists');
    process.exit(0);
  }
  const passwordHash = await bcrypt.hash('Password@123', 10);
  const owner = new Owner({ name: 'Default Owner', phoneNumber: '9999999999', passwordHash, email: 'owner@example.com' });
  await owner.save();
  console.log('Default owner created with phone 9999999999 and password Password@123');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});

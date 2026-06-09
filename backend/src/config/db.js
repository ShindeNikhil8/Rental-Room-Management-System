const mongoose = require('mongoose');

const connectDatabase = async (uri) => {
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
  console.log('MongoDB connected successfully');
};

module.exports = connectDatabase;

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vulnscope', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Routes
app.get('/', (req, res) => {
  res.send('VulnScope AI Backend is running');
});

// Import Routes
const cveRoutes = require('./routes/cve.routes');
const analyzeRoutes = require('./routes/analyze.routes');
const gavRoutes = require('./routes/gav.routes');
const riskRoutes = require('./routes/risk.routes');
const fixRoutes = require('./routes/fix.routes');
const adkRoutes = require('./routes/adk.routes');

app.use('/api/cve', cveRoutes);
app.use('/api/analyze', analyzeRoutes);
const githubRoutes = require('./routes/github.routes');
app.use('/api/analyze', githubRoutes); // Merging into /api/analyze namespace to match requirement POST /api/analyze/github
app.use('/api/gav', gavRoutes);
app.use('/api/risk', riskRoutes);
app.use('/api/fix', fixRoutes);
app.use('/api/adk', adkRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

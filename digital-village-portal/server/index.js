const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/auth.routes');
const announcementsRoutes = require('./src/routes/announcements.routes');
const schemesRoutes = require('./src/routes/schemes.routes');
const complaintsRoutes = require('./src/routes/complaints.routes');
const jobsRoutes = require('./src/routes/jobs.routes');
const educationRoutes = require('./src/routes/education.routes');
const healthRoutes = require('./src/routes/health.routes');
const adminRoutes = require('./src/routes/admin.routes');
const homeRoutes = require('./src/routes/home.routes');

dotenv.config();


const app = express();

app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.use('/api/auth', authRoutes);
app.use('/api/announcements', announcementsRoutes);
app.use('/api/schemes', schemesRoutes);
app.use('/api/complaints', complaintsRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/education', educationRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/home', homeRoutes);

const PORT = process.env.PORT || 5000;


connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });


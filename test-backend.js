const express = require("express");
const app = express();
const PORT = 3003;

// Enable CORS for all routes
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  next();
});

app.use(express.json());

// Simple test endpoint
app.get("/api/test", (req, res) => {
  res.json({
    message: "Backend is working!",
    timestamp: new Date().toISOString(),
    port: PORT,
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "Test Backend",
    port: PORT,
  });
});

// Events test endpoint
app.get("/api/events", (req, res) => {
  res.json({
    events: [
      {
        id: 1,
        name: "Test Event",
        type: "test",
        date: "2023-11-15",
        time: "9:00 AM - 5:00 PM",
        location: "Test Location",
        description: "Test event for backend verification",
        reminderSet: false,
        reminderTime: "1 hour before",
      },
    ],
    stats: {
      total: 1,
      upcoming: 1,
    },
  });
});

app.listen(PORT, () => {
  console.log(`✅ Test backend running on http://localhost:${PORT}`);
  console.log(`✅ Test endpoints:`);
  console.log(`   - http://localhost:${PORT}/api/test`);
  console.log(`   - http://localhost:${PORT}/api/health`);
  console.log(`   - http://localhost:${PORT}/api/events`);
});

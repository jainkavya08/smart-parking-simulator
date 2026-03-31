const express = require('express');
const cors = require('cors');
const path = require('path');
const { spawn } = require('child_process');

const app = express();
const PORT = 5000;

app.use(cors());
// Serve videos statically
app.use('/parking_footages', express.static(path.join(__dirname, 'parking_footages')));

const locations = [
  { name: 'Mumbai', video: 'video1.mp4' },
  { name: 'Pune', video: 'video2.mp4' },
  { name: 'Lonavala', video: 'video3.mp4' },
  { name: 'Manali', video: 'video4.mp4' }
];

app.get('/api/parking-status', async (req, res) => {
  try {
    const statusPromises = locations.map((loc) => {
      return new Promise((resolve) => {
        const videoPath = path.join(__dirname, 'parking_footages', loc.video);
        const pythonProcess = spawn('python3', [path.join(__dirname, '../ai_module/detect_parking.py'), videoPath]);

        let aiResult = '';
        pythonProcess.stdout.on('data', (data) => {
          aiResult += data.toString();
        });

        pythonProcess.on('close', (code) => {
          resolve({
            location: loc.name,
            status: aiResult.trim() || 'free',
            video: loc.video
          });
        });

        pythonProcess.on('error', (err) => {
          console.error(`Error spawning python3:`, err);
          // Fallback to static mock if python3 fails
          resolve({
            location: loc.name,
            status: (loc.video === 'video1.mp4' || loc.video === 'video4.mp4') ? 'occupied' : 'free',
            video: loc.video
          });
        });
      });
    });

    const results = await Promise.all(statusPromises);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});

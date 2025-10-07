import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

// __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

// Minimal CORS for local dev
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Serve static images from server/public/images at /images
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));

// Static profile store (no request parameter). Will be replaced by login/user system later.
const profileStore = {
  name: '旅行者',
  money: 2399,
  experience: 1290, 
};

// Helper: map level ranges to image names (return absolute URL)
function imageForLevel(level, baseUrl) {
  if (level >= 0 && level < 25) return `${baseUrl}/images/p1.png`;
  if (level >= 25 && level < 50) return `${baseUrl}/images/p2.png`;
  if (level >= 50 && level < 75) return `${baseUrl}/images/p3.png`;
  return `${baseUrl}/images/p4.png`; // [75, +∞)
}

// GET /api/profile
// Level = floor(exp / 100), image depends on experience bucket
app.get('/api/profile', (req, res) => {
  const { experience } = profileStore;
  const level = Math.floor(experience / 100);
  const baseUrl = `${req.protocol}://${req.get('host')}`;

  const profile = {
    ...profileStore,
    level,
    image: imageForLevel(level, baseUrl),
  };

  res.json(profile);
});

// Static task store (will be replaced by a database later)
const tasks = [
  {
    id: 'task-1',
    parent: null,
    name: '每日阅读',
    total_amount: 60,
    unit: '分钟',
    children: [],
    layer: 0,
    reward: {
      experience: 20,
      money: 10
    },
    instances: [
      { date: '2025-10-07', is_complete: false, progress: 30 },
      { date: '2024-07-25', is_complete: true, progress: 60 }
    ]
  },
  {
    id: 'task-2',
    parent: null,
    name: '锻炼',
    total_amount: 1,
    unit: '次',
    children: [],
    layer: 0,
    reward: {
      experience: 30,
      money: 5
    },
    instances: [
      { date: '2025-10-07', is_complete: false, progress: 0 }
    ]
  }
];

// GET /api/tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// POST /api/tasks - Complete a task and get rewards
app.post('/api/tasks', (req, res) => {
  const { taskId, instanceDate } = req.body;

  if (!taskId || !instanceDate) {
    return res.status(400).json({ msg: 'taskId and instanceDate are required' });
  }

  const task = tasks.find(t => t.id === taskId);
  if (!task) {
    return res.status(404).json({ msg: 'Task not found' });
  }

  const taskInstance = task.instances.find(i => i.date === instanceDate);
  if (!taskInstance) {
    return res.status(404).json({ msg: 'Task instance not found for the given date' });
  }

  if (taskInstance.is_complete) {
    return res.status(400).json({ msg: 'Task already completed' });
  }

  // Add rewards to the profile
  profileStore.experience += task.reward.experience;
  profileStore.money += task.reward.money;

  // Mark task as complete
  taskInstance.is_complete = true;
  taskInstance.progress = task.total_amount; // Assuming completion means full progress

  // Return the updated profile
  const level = Math.floor(profileStore.experience / 100);
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  const updatedProfile = {
    ...profileStore,
    level,
    image: imageForLevel(level, baseUrl),
  };

  res.json(updatedProfile);
});


// Fallback 404 for any unmatched route
app.use((req, res) => {
  res.status(404).json({ msg: 'Route not found' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import projectsRouter from './routes/projects.js';
import skillsRouter from './routes/skills.js';
import Project from './models/Project.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/projects', projectsRouter);
app.use('/api/skills', skillsRouter);

app.get('/api/about', (req, res) => {
  res.json({
    name: 'Your Name',
    role: 'Full-Stack Developer',
    description: 'I build beautiful web experiences with React, Node.js, and MongoDB.',
    email: 'youremail@example.com',
    location: 'Remote / Your City'
  });
});

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';
const PORT = process.env.PORT || 5000;

async function seedData() {
  const count = await Project.countDocuments();
  if (count > 0) return;

  const samples = [
    {
      title: 'Portfolio Website',
      description: 'A responsive portfolio built with React and Express to showcase projects and skills.',
      techStack: ['React', 'Express', 'MongoDB', 'Vite'],
      link: 'https://example.com',
      category: 'Web',
      image: ''
    },
    {
      title: 'Task Manager API',
      description: 'REST API for task management with authentication, validation, and MongoDB persistence.',
      techStack: ['Node.js', 'Express', 'MongoDB'],
      link: 'https://example.com',
      category: 'Backend',
      image: ''
    }
  ];

  await Project.insertMany(samples);
  console.log('Seeded sample project data');
}

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedData();
    app.listen(PORT, () => {
      console.log(`Portfolio API running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });

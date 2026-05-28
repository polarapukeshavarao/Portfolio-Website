import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json([
    { name: 'React', level: 'Advanced' },
    { name: 'Node.js', level: 'Advanced' },
    { name: 'Express', level: 'Advanced' },
    { name: 'MongoDB', level: 'Intermediate' },
    { name: 'JavaScript', level: 'Advanced' },
    { name: 'HTML & CSS', level: 'Advanced' }
  ]);
});

export default router;

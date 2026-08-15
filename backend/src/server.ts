import app from './app';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 SkillGap AI Backend Server running on http://localhost:${PORT}`);
});

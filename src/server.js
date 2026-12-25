import 'dotenv/config';
import app from './index.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

try {
  await connectDB();
  app.listen(PORT, () => console.log(`Server on port ${PORT}`));
} catch (err) {
  console.log('ERROR:', err.name);
  console.log(err.message);
  process.exit(1);
}
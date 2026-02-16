import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
dotenv.config();
import {getFeatures, createFeatureFlag} from './flagsmith.service.js'

const app  = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000; // fallback to 4000

app.get('/api/features', async (_, res) => {
  try {
    const features = await getFeatures();
    res.json(features);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/create-feature', async (req, res) => {
  try {
    const { name, description, default_enabled } = req.body;
    const created = await createFeatureFlag(name, description, default_enabled || false);
    res.json(created);
  } catch (err) {
    console.error('Error creating feature flag:', err);
    res.status(500).json({ error: err.message || String(err) });
  }
});








app.listen(PORT,()=>{
    console.log("listening on port 4000")
})
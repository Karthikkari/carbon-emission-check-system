// server.js - Node.js and Express.js server file

const express = require('express');
const path = require('path');
const admin = require('firebase-admin');
const bodyParser = require('body-parser');
const cors = require('cors');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Firebase Admin SDK
const serviceAccount = require('./serviceAccountKey.json'); // Create this file from Firebase console

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://your-firebase-project.firebaseio.com'
});

const db = admin.firestore();

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoints
app.get('/api/emissions', async (req, res) => {
  try {
    const userId = req.query.userId;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    const emissionsSnapshot = await db.collection('emissions')
      .where('userId', '==', userId)
      .orderBy('timestamp', 'desc')
      .get();
    
    const emissions = [];
    emissionsSnapshot.forEach(doc => {
      emissions.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    res.json(emissions);
  } catch (error) {
    console.error('Error fetching emissions:', error);
    res.status(500).json({ error: 'Failed to fetch emissions' });
  }
});

app.post('/api/emissions', async (req, res) => {
  try {
    const emission = req.body;
    
    if (!emission.userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    // Add server timestamp
    emission.timestamp = admin.firestore.FieldValue.serverTimestamp();
    
    const docRef = await db.collection('emissions').add(emission);
    
    res.status(201).json({
      id: docRef.id,
      message: 'Emission data saved successfully'
    });
  } catch (error) {
    console.error('Error saving emission data:', error);
    res.status(500).json({ error: 'Failed to save emission data' });
  }
});

app.delete('/api/emissions/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const userId = req.query.userId;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    // Check if the emission belongs to the user
    const emissionDoc = await db.collection('emissions').doc(id).get();
    
    if (!emissionDoc.exists) {
      return res.status(404).json({ error: 'Emission record not found' });
    }
    
    if (emissionDoc.data().userId !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    
    await db.collection('emissions').doc(id).delete();
    
    res.json({ message: 'Emission record deleted successfully' });
  } catch (error) {
    console.error('Error deleting emission record:', error);
    res.status(500).json({ error: 'Failed to delete emission record' });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const userId = req.query.userId;
    
    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }
    
    const emissionsSnapshot = await db.collection('emissions')
      .where('userId', '==', userId)
      .get();
    
    let totalEmissions = 0;
    let totalDistance = 0;
    let emissionCount = 0;
    
    emissionsSnapshot.forEach(doc => {
      const data = doc.data();
      totalEmissions += data.yearlyEmission || 0;
      totalDistance += data.distance || 0;
      emissionCount++;
    });
    
    const stats = {
      totalEmissions,
      totalDistance,
      emissionCount,
      averageEmission: emissionCount > 0 ? totalEmissions / emissionCount : 0,
      treesRequired: Math.ceil(totalEmissions / 21) // Average tree absorbs about 21kg CO2 per year
    };
    
    res.json(stats);
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// User Authentication API endpoints
app.post('/api/register', async (req, res) => {
  try {
    const { email, password, fullName } = req.body;
    
    if (!email || !password || !fullName) {
      return res.status(400).json({ error: 'Email, password, and full name are required' });
    }
    
    // Create user in Firebase Auth
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: fullName
    });
    
    // Create user document in Firestore
    await db.collection('users').doc(userRecord.uid).set({
      email,
      fullName,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
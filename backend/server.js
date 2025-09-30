const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de sécurité
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100
});
app.use('/api/', limiter);

// Parser JSON
app.use(express.json());

// Servir les fichiers statiques
app.use(express.static(path.join(__dirname, '../frontend')));

// Route de test
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Route pour récupérer les jobs (simulation pour l'instant)
app.get('/api/jobs/truck', (req, res) => {
    const { truck_id, date } = req.query;
    
    // Données de test
    const sampleJobs = [
        {
            id: 'JOB001',
            client_name: 'Jean Dupont',
            client_phone: '0123456789',
            pickup_address: '123 Rue de la Paix, Paris',
            delivery_address: '456 Avenue des Champs, Lyon',
            scheduled_time: '09:00',
            base_amount: 450,
            status: 'pending',
            truck_id: truck_id
        },
        {
            id: 'JOB002',
            client_name: 'Marie Martin',
            client_phone: '0987654321',
            pickup_address: '789 Boulevard Saint-Germain, Paris',
            delivery_address: '321 Rue de la République, Marseille',
            scheduled_time: '14:00',
            base_amount: 680,
            status: 'pending',
            truck_id: truck_id
        }
    ];
    
    res.json({
        success: true,
        data: sampleJobs,
        count: sampleJobs.length
    });
});

// Route pour traiter les paiements (simulation)
app.post('/api/payments/pax/process', (req, res) => {
    const { amount, jobId } = req.body;
    
    console.log(`💳 Simulation paiement: ${amount}€ pour job ${jobId}`);
    
    // Simulation d'un paiement réussi
    setTimeout(() => {
        res.json({
            success: true,
            reference: `PAY-${Date.now()}`,
            amount: amount,
            timestamp: new Date().toISOString(),
            cardType: 'VISA',
            last4Digits: '1234'
        });
    }, 2000); // Délai de 2 secondes pour simuler le traitement
});

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur DeménagePro démarré sur le port ${PORT}`);
    console.log(`📱 Application accessible sur: http://localhost:${PORT}`);
    console.log(`🔗 API disponible sur: http://localhost:${PORT}/api`);
});

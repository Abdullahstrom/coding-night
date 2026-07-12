const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true }
});


const assetSchema = new mongoose.Schema({
    assetName: { type: String, required: true },
    assetCode: { type: String, required: true },
    status: { type: String, default: "Operational" },
    nextMaintenance: { type: String, default: "Set nahi ki" },
    lastMaintenanceDate: { type: String, default: "Kabhie nahi hui" },
    totalMaintenanceCount: { type: Number, default: 0 }
});

const complaintSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    priority: { type: String, required: true }, 
    status: { type: String, default: "Open" } 
});

const Complaint = mongoose.model('Complaint', complaintSchema);

const User = mongoose.model('User', userSchema);
const Asset = mongoose.model('Asset', assetSchema);

module.exports = { User, Asset,Complaint };

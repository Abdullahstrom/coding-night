
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

const { User, Asset,Complaint } = require('./schema'); 

app.use(express.json());
app.use(cors());

const MONGO_URI = "mongodb://Abdullah:abdullah2011@ac-h2sgnbd-shard-00-00.ppntkfi.mongodb.net:27017,ac-h2sgnbd-shard-00-01.ppntkfi.mongodb.net:27017,ac-h2sgnbd-shard-00-02.ppntkfi.mongodb.net:27017/assetcare?ssl=true&replicaSet=atlas-ndlezi-shard-0&authSource=admin&appName=cluster0";

mongoose.connect(MONGO_URI)
    .then(() => console.log("Bhai Wah! MongoDB kamyaabi se connect ho gaya hai."))
    .catch((err) => console.error("Database connection mein error aaya:", err));



app.post('/api/signup', (req, res) => {
    const { name, email, password, role } = req.body;

    User.findOne({ email: email })
    .then((userExists) => {
        if (userExists) {
            return res.json({ success: false, message: "Email pehle se register hai bhai!" });
        }

        const newUser = new User({ name, email, password, role });
        newUser.save()
        .then(() => {
            res.json({ success: true, message: "User save ho gaya!" });
        });
    });
});


app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    User.findOne({ email: email })
    .then((user) => {
        if (!user) {
            return res.json({ success: false, message: "Email galat hai ya account nahi bana!" });
        }

        if (user.password === password) {
            res.json({ success: true, message: "Login kamyaabi se ho gaya!" });
        } else {
            res.json({ success: false, message: "Password galat hai bhai!" });
        }
    });
});


app.post('/api/assets', (req, res) => {
    const { assetName, assetCode, status, nextMaintenance } = req.body;

    const newAsset = new Asset({
        assetName: assetName,
        assetCode: assetCode,
        status: status,
        nextMaintenance: nextMaintenance || "Set nahi ki"
    });

    newAsset.save()
    .then(() => {
        res.json({ success: true, message: "Asset database mein save ho gaya!" });
    })
    .catch((err) => {
        res.json({ success: false, message: "Error: Asset save nahi ho saka!" });
    });
});


app.get('/api/assets', (req, res) => {
    Asset.find()
    .then((assets) => {
        const cleanAssets = assets.map(item => {
            return {
                name: item.assetName,
                code: item.assetCode,
                status: item.status,
                nextDate: item.nextMaintenance,
                lastMaintenanceDate: item.lastMaintenanceDate,
                totalMaintenanceCount: item.totalMaintenanceCount
            };
        });
        res.json({ success: true, assets: cleanAssets });
    })
    .catch((err) => {
        res.json({ success: false, message: "Data fetch karne mein error aaya!" });
    });
});


app.get('/api/technicians', (req, res) => {
    User.find({ role: 'technician' })
    .then((techs) => {
        const cleanTechs = techs.map(item => {
            return {
                name: item.name,
                email: item.email,
                role: item.role,
                activeTasks: 0 
            };
        });
        res.json({ success: true, technicians: cleanTechs });
    })
    .catch((err) => {
        res.json({ success: false, message: "Error aaya!" });
    });
});

app.post('/api/complaints', (req, res) => {
    const { title, description, priority } = req.body;

    const newComplaint = new Complaint({
        title: title,
        description: description,
        priority: priority
    });

    newComplaint.save()
    .then(() => {
        res.json({ success: true, message: "Issue register ho gaya!" });
    })
    .catch((err) => {
        res.json({ success: false, message: "Error: Issue save nahi ho saka!" });
    });
});


app.get('/api/complaints', (req, res) => {
    Complaint.find()
    .then((complaints) => {
        const cleanComplaints = complaints.map(item => {
            return {
                id: item._id,
                title: item.title,
                description: item.description,
                priority: item.priority,
                status: item.status
            };
        });
        res.json({ success: true, complaints: cleanComplaints });
    })
    .catch((err) => {
        res.json({ success: false, message: "Issues fetch karne mein error aaya!" });
    });
});

app.get('/api/assets', (req, res) => {
    Asset.find()
    .then((assets) => {
        const cleanAssets = assets.map(item => {
            return {
                name: item.assetName,
                code: item.assetCode,
                status: item.status,
                nextDate: item.nextMaintenance,
                lastMaintenanceDate: item.lastMaintenanceDate,
                totalMaintenanceCount: item.totalMaintenanceCount
            };
        });
        res.json({ success: true, assets: cleanAssets });
    })
    .catch((err) => {
        res.json({ success: false, message: "Data fetch karne mein error aaya!" });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server port ${PORT} par start ho gaya hai!`);
});


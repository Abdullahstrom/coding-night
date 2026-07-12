const complaintSchema = new mongoose.Schema({
    title: String,
    description: String,
    priority: String, 
    status: { type: String, default: 'Open' }, 
    
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, 
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, 
    asset: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },     
    
    date: { type: Date, default: Date.now }
});
const Complaint = mongoose.model('Complaint', complaintSchema);

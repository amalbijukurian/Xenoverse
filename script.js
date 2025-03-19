// Global variables
let currentUser = {
    role: null,
    name: null,
    id: null
};

// Helper function to show a specific screen
function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show the requested screen
    document.getElementById(screenId).classList.add('active');
    
    // Add fade-in animation
    const activeScreen = document.getElementById(screenId);
    activeScreen.style.animation = 'none';
    activeScreen.offsetHeight; // Trigger reflow
    activeScreen.style.animation = 'fadeIn 0.5s ease-in-out';
}

// Handle role selection
function selectRole(role) {
    currentUser.role = role;
    
    // Simulate authentication (in a real app, this would involve actual authentication)
    if (role === 'patient') {
        currentUser.name = 'John Doe';
        currentUser.id = 'P12345';
        showScreen('patient-dashboard');
    } else {
        currentUser.name = 'Dr. Sarah Johnson';
        currentUser.id = 'D54321';
        showScreen('doctor-dashboard');
    }
}

// Event handlers for the patient dashboard
function setupPatientDashboard() {
    // Sidebar navigation
    const sidebarItems = document.querySelectorAll('#patient-dashboard .sidebar li');
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            sidebarItems.forEach(i => i.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // In a real app, this would load different content sections
            const itemText = this.textContent.trim();
            updatePatientContent(itemText);
        });
    });
    
    // Filter buttons
    const filterBtns = document.querySelectorAll('#patient-dashboard .filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // In a real app, this would filter the records
            const filterType = this.textContent.trim();
            filterRecords(filterType);
        });
    });
    
    // Upload button
    const uploadBtn = document.querySelector('#patient-dashboard .upload-btn');
    uploadBtn.addEventListener('click', function() {
        // In a real app, this would open a file upload dialog
        alert('In a real app, this would open a secure file upload interface to add medical records to the blockchain.');
    });
    
    // Record action buttons
    const recordActions = document.querySelectorAll('#patient-dashboard .record-actions button');
    recordActions.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const action = this.querySelector('i').className;
            const recordCard = this.closest('.record-card');
            const recordTitle = recordCard.querySelector('h4').textContent;
            
            if (action.includes('eye')) {
                alert(`Viewing details for: ${recordTitle}`);
            } else if (action.includes('download')) {
                alert(`Downloading: ${recordTitle}`);
            } else if (action.includes('share')) {
                alert(`Sharing options for: ${recordTitle}`);
            }
        });
    });
}

// Function to update patient dashboard content based on sidebar selection
function updatePatientContent(selectedItem) {
    const mainContent = document.querySelector('#patient-dashboard .main-content');
    const currentTitle = mainContent.querySelector('h2').textContent;
    
    if (selectedItem.includes('Medical Records') && !currentTitle.includes('Medical Records')) {
        // Just a simulation - in a real app, this would load actual content
        mainContent.querySelector('h2').textContent = 'My Medical Records';
    } else if (selectedItem.includes('Access Logs') && !currentTitle.includes('Access Logs')) {
        // Just a simulation - in a real app, this would load actual content
        mainContent.querySelector('h2').textContent = 'Access Logs';
        alert('In a full implementation, this would show a blockchain-verified log of all accesses to your medical records.');
    } else if (selectedItem.includes('Upload Documents') && !currentTitle.includes('Upload')) {
        // Just a simulation - in a real app, this would load actual content
        mainContent.querySelector('h2').textContent = 'Upload Medical Documents';
        alert('In a full implementation, this would provide a form to upload and encrypt new medical documents to the blockchain.');
    } else if (selectedItem.includes('Permissions') && !currentTitle.includes('Permissions')) {
        // Just a simulation - in a real app, this would load actual content
        mainContent.querySelector('h2').textContent = 'Manage Access Permissions';
        alert('In a full implementation, this would allow you to grant and revoke access to specific doctors or healthcare providers.');
    }
}

// Function to filter records (simulated)
function filterRecords(filterType) {
    console.log(`Filtering records by: ${filterType}`);
    // In a real app, this would actually filter the displayed records
}

// Event handlers for the doctor dashboard
function setupDoctorDashboard() {
    // Sidebar navigation
    const sidebarItems = document.querySelectorAll('#doctor-dashboard .sidebar li');
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            sidebarItems.forEach(i => i.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // In a real app, this would load different content sections
            const itemText = this.textContent.trim();
            updateDoctorContent(itemText);
        });
    });
    
    // Patient cards
    const patientCards = document.querySelectorAll('#doctor-dashboard .patient-card');
    patientCards.forEach(card => {
        const viewBtn = card.querySelector('.secondary-btn');
        viewBtn.addEventListener('click', function() {
            const patientName = card.querySelector('h4').textContent;
            const patientId = card.querySelector('p').textContent.split(':')[1].trim();
            alert(`Requesting blockchain access to ${patientName}'s records. In a real app, this would verify your access permissions through the blockchain before displaying records.`);
        });
    });
    
    // Diagnosis form submission
    const diagnosisForm = document.querySelector('#doctor-dashboard .diagnosis-form');
    const submitBtn = diagnosisForm.querySelector('.primary-btn');
    submitBtn.addEventListener('click', function() {
        const patientId = diagnosisForm.querySelector('input[placeholder="Enter patient ID"]').value;
        const title = diagnosisForm.querySelector('input[placeholder="Enter diagnosis title"]').value;
        
        if (patientId && title) {
            alert(`In a real implementation, this diagnosis would be encrypted and added to the blockchain with a timestamp and your digital signature as ${currentUser.name}`);
        } else {
            alert('Please fill in all required fields');
        }
    });
}

// Function to update doctor dashboard content based on sidebar selection
function updateDoctorContent(selectedItem) {
    const mainContent = document.querySelector('#doctor-dashboard .main-content');
    const currentTitle = mainContent.querySelector('h2').textContent;
    
    if (selectedItem.includes('Patients') && !currentTitle.includes('Patient')) {
        // Just a simulation - in a real app, this would load actual content
        mainContent.querySelector('h2').textContent = 'Patient Records';
    } else if (selectedItem.includes('Recent Access') && !currentTitle.includes('Recent Access')) {
        // Just a simulation - in a real app, this would load actual content
        mainContent.querySelector('h2').textContent = 'Recent Access History';
        alert('In a full implementation, this would show your recent access history to patient records, all verified by blockchain.');
    } else if (selectedItem.includes('Add Diagnosis') && !currentTitle.includes('Add Diagnosis')) {
        // Just a simulation - in a real app, this would load actual content
        mainContent.querySelector('h2').textContent = 'Add New Diagnosis';
        alert('In a full implementation, this form would allow you to add new diagnoses that would be timestamped and signed on the blockchain.');
    }
}

// Simulated blockchain verification (in a real app, this would interact with actual blockchain)
function simulateBlockchainVerification() {
    console.log('Performing blockchain verification...');
    // This would be replaced with actual blockchain interaction in a real implementation
    return new Promise(resolve => {
        setTimeout(() => {
            console.log('Blockchain verification completed');
            resolve(true);
        }, 1000);
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('MediChain application initialized');
    
    // Set up event handlers for patient dashboard
    setupPatientDashboard();
    
    // Set up event handlers for doctor dashboard
    setupDoctorDashboard();
    
    // Simulate blockchain connection
    simulateBlockchainVerification().then(connected => {
        if (connected) {
            console.log('Connected to blockchain network');
        }
    });
}); 
// Hospital Bed Booking Application JavaScript
class HospitalApp {
    constructor() {
        this.currentLanguage = 'en';
        this.currentUser = null;
        this.currentView = 'list';
        this.selectedHospital = null;
        this.hospitals = [];
        this.filteredHospitals = [];
        
        // Initialize the app
        this.init();
    }

    init() {
        this.loadHospitalData();
        this.bindEvents();
        this.startRealTimeUpdates();
    }

    loadHospitalData() {
        // Hospital data from the provided JSON
        this.hospitals = [
            {
                "id": 1,
                "name": "Government Medical College and Hospital (GMCH)",
                "address": "Medical Square, Hanuman Nagar, Nagpur, Maharashtra 440009",
                "latitude": 21.1458,
                "longitude": 79.0882,
                "phone": "0712-2701642",
                "website": "gmcnagpur.org",
                "type": "Government Hospital",
                "rating": 4.1,
                "beds": {
                    "general": {"total": 800, "available": 45},
                    "icu": {"total": 120, "available": 8},
                    "emergency": {"total": 80, "available": 15},
                    "maternity": {"total": 150, "available": 32}
                },
                "specialties": ["General Medicine", "Surgery", "Cardiology", "Neurology", "Orthopedics", "Gynecology", "Pediatrics"],
                "emergency_services": true,
                "distance": 2.8,
                "doctors": [
                    {
                        "name": "Dr. Pankaj G. Dhoble",
                        "specialty": "Physician",
                        "qualification": "MBBS, MD",
                        "experience": 25,
                        "phone": "9823456789",
                        "available_hours": "9:00 AM - 5:00 PM",
                        "consultation_fee": "₹500"
                    }
                ],
                "nurses": [
                    {
                        "name": "Mrs. Pratibha Patel",
                        "designation": "Nursing Superintendent",
                        "qualification": "GNM",
                        "reg_no": "XVII-25255",
                        "phone": "9823456790",
                        "services": ["ICU Care", "General Ward", "Home Nursing"]
                    }
                ]
            },
            {
                "id": 2,
                "name": "Wockhardt Hospital",
                "address": "North Ambazari Road, Ambazari, Nagpur - 440033",
                "latitude": 21.1658,
                "longitude": 79.0482,
                "phone": "0712-6624100",
                "website": "wockhardthospitals.com",
                "type": "Multi-specialty Private Hospital",
                "rating": 4.5,
                "beds": {
                    "general": {"total": 150, "available": 12},
                    "icu": {"total": 40, "available": 3},
                    "emergency": {"total": 25, "available": 6},
                    "maternity": {"total": 30, "available": 8}
                },
                "specialties": ["Cardiology", "Neurology", "Orthopedics", "Gastroenterology", "Oncology"],
                "emergency_services": true,
                "distance": 3.2,
                "doctors": [
                    {
                        "name": "Dr. Nitin Tiwari",
                        "specialty": "Interventional Cardiology",
                        "qualification": "DM, DNB Card, MD, DNB Med",
                        "experience": 20,
                        "phone": "9876543210",
                        "available_hours": "10:00 AM - 6:00 PM",
                        "consultation_fee": "₹1200"
                    },
                    {
                        "name": "Dr. Ankur Jain",
                        "specialty": "Neurology",
                        "qualification": "MBBS, DNB General Medicine, MD Medicine",
                        "experience": 18,
                        "phone": "9876543211",
                        "available_hours": "9:00 AM - 5:00 PM",
                        "consultation_fee": "₹1000"
                    }
                ],
                "nurses": [
                    {
                        "name": "Sister Mary Thomas",
                        "designation": "ICU In-charge",
                        "qualification": "BSc Nursing",
                        "reg_no": "MH-45632",
                        "phone": "9876543212",
                        "services": ["ICU Care", "Critical Care", "Post-operative Care"]
                    }
                ]
            },
            {
                "id": 3,
                "name": "KIMS-Kingsway Hospital",
                "address": "44, Kingsway Road, Near Kasturchand Park, Nagpur, Maharashtra 440001",
                "latitude": 21.1458,
                "longitude": 79.0882,
                "phone": "7122523996",
                "website": "kimshospitals.com",
                "type": "Multi-specialty Teaching Hospital",
                "rating": 4.4,
                "beds": {
                    "general": {"total": 300, "available": 25},
                    "icu": {"total": 80, "available": 5},
                    "emergency": {"total": 30, "available": 8},
                    "maternity": {"total": 40, "available": 12}
                },
                "specialties": ["Cardiology", "Neurosurgery", "Oncology", "Nephrology", "Gastroenterology"],
                "emergency_services": true,
                "distance": 1.8,
                "doctors": [
                    {
                        "name": "Dr. Rita Bang",
                        "specialty": "Gynecology & Obstetrics",
                        "qualification": "MBBS, MD",
                        "experience": 15,
                        "phone": "9529072656",
                        "available_hours": "10:00 AM - 4:00 PM",
                        "consultation_fee": "₹800"
                    }
                ],
                "nurses": [
                    {
                        "name": "Ms. Deepika Sharma",
                        "designation": "OT Nurse",
                        "qualification": "BSc Nursing",
                        "reg_no": "MH-78901",
                        "phone": "9529072657",
                        "services": ["Operation Theatre", "Post-surgical Care", "Maternity Care"]
                    }
                ]
            },
            {
                "id": 4,
                "name": "Orange City Hospital & Research Institute",
                "address": "19, Khamla Road Veer Sawarkar Square, Nagpur, Maharashtra 440015",
                "latitude": 21.1258,
                "longitude": 79.1082,
                "phone": "0712-6629000",
                "website": "orangecityhospital.com",
                "type": "Multi-specialty Hospital",
                "rating": 4.2,
                "beds": {
                    "general": {"total": 150, "available": 18},
                    "icu": {"total": 35, "available": 4},
                    "emergency": {"total": 20, "available": 7},
                    "maternity": {"total": 25, "available": 9}
                },
                "specialties": ["Cardiology", "Orthopedics", "Neurology", "Plastic Surgery"],
                "emergency_services": true,
                "distance": 4.1,
                "doctors": [
                    {
                        "name": "Dr. Prajaktam Lende",
                        "specialty": "Orthopedics",
                        "qualification": "MBBS, MS Orthopedics",
                        "experience": 12,
                        "phone": "9801980100",
                        "available_hours": "9:00 AM - 1:00 PM, 5:00 PM - 8:00 PM",
                        "consultation_fee": "₹700"
                    }
                ],
                "nurses": [
                    {
                        "name": "Ms. Priya Jambhulkar",
                        "designation": "Staff Nurse",
                        "qualification": "GNM",
                        "reg_no": "XXVIII-60054",
                        "phone": "9801980101",
                        "services": ["General Ward", "Emergency Care", "Home Nursing"]
                    }
                ]
            },
            {
                "id": 5,
                "name": "AIIMS Nagpur",
                "address": "MIHAN, Nagpur, Maharashtra 441108",
                "latitude": 21.0358,
                "longitude": 79.0482,
                "phone": "0712-2975555",
                "website": "aiimsnagpur.edu.in",
                "type": "Government Medical Institute",
                "rating": 4.6,
                "beds": {
                    "general": {"total": 750, "available": 35},
                    "icu": {"total": 150, "available": 12},
                    "emergency": {"total": 60, "available": 18},
                    "maternity": {"total": 100, "available": 22}
                },
                "specialties": ["All Specialties", "Super Specialty Care", "Trauma Care"],
                "emergency_services": true,
                "distance": 15.2,
                "doctors": [
                    {
                        "name": "Dr. Amit Kumar",
                        "specialty": "Pediatrics & Neonatology",
                        "qualification": "DM Neonatology, MD Pediatrics, MBBS",
                        "experience": 12,
                        "phone": "9823567890",
                        "available_hours": "12:00 PM - 10:00 PM",
                        "consultation_fee": "₹600"
                    }
                ],
                "nurses": [
                    {
                        "name": "Ms. Sunita Patil",
                        "designation": "Staff Nurse",
                        "qualification": "BSc Nursing",
                        "reg_no": "AI-12345",
                        "phone": "9823567891",
                        "services": ["NICU", "Pediatric Care", "Critical Care"]
                    }
                ]
            },
            {
                "id": 6,
                "name": "Care Hospital",
                "address": "3 Farmland, Panchsheel Square, Wardha Road, Nagpur, Maharashtra 440012",
                "latitude": 21.1158,
                "longitude": 79.0682,
                "phone": "0712-6165656",
                "website": "carehospitals.com",
                "type": "Multi-specialty Hospital",
                "rating": 4.3,
                "beds": {
                    "general": {"total": 105, "available": 14},
                    "icu": {"total": 25, "available": 2},
                    "emergency": {"total": 15, "available": 5},
                    "maternity": {"total": 20, "available": 6}
                },
                "specialties": ["Cardiology", "Nephrology", "Urology", "Orthopedics"],
                "emergency_services": true,
                "distance": 3.8,
                "doctors": [
                    {
                        "name": "Dr. Vaibhav Agrawal",
                        "specialty": "General Physician & Cardiology",
                        "qualification": "MBBS, MD",
                        "experience": 14,
                        "phone": "9876543222",
                        "available_hours": "10:00 AM - 5:00 PM",
                        "consultation_fee": "₹900"
                    }
                ],
                "nurses": [
                    {
                        "name": "Ms. Kavita Solanke",
                        "designation": "Staff Nurse",
                        "qualification": "GNM",
                        "reg_no": "XXVIII-65922",
                        "phone": "9876543223",
                        "services": ["Cardiac Care", "General Ward", "Home Nursing"]
                    }
                ]
            }
        ];

        this.filteredHospitals = [...this.hospitals];
    }

    bindEvents() {
        // Wait for DOM to be fully loaded
        document.addEventListener('DOMContentLoaded', () => {
            this.setupEventListeners();
        });
        
        // If DOM is already loaded, setup immediately
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupEventListeners();
            });
        } else {
            this.setupEventListeners();
        }
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin(e);
            });
        }

        // Filters with null checks
        const bedTypeFilter = document.getElementById('bedTypeFilter');
        const specialtyFilter = document.getElementById('specialtyFilter');
        const distanceFilter = document.getElementById('distanceFilter');
        
        if (bedTypeFilter) bedTypeFilter.addEventListener('change', () => this.applyFilters());
        if (specialtyFilter) specialtyFilter.addEventListener('change', () => this.applyFilters());
        if (distanceFilter) distanceFilter.addEventListener('change', () => this.applyFilters());

        // Booking form
        const bookingForm = document.getElementById('bookingForm');
        if (bookingForm) {
            bookingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleBooking(e);
            });
        }

        // Modal close events
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeAllModals();
            }
        });
    }

    handleLogin(e) {
        e.preventDefault();
        
        const mobileInput = document.getElementById('mobileNumber');
        const nameInput = document.getElementById('fullName');
        
        if (!mobileInput || !nameInput) {
            console.error('Input fields not found');
            return;
        }
        
        const mobileNumber = mobileInput.value.trim();
        const fullName = nameInput.value.trim();

        console.log('Login attempt:', { mobile: mobileNumber, name: fullName });

        // Clear previous errors
        const errorElement = document.getElementById('mobileError');
        if (errorElement) {
            errorElement.style.display = 'none';
        }

        // Validate inputs
        if (!mobileNumber || !fullName) {
            this.showError('mobileError', 'Please fill in all fields');
            return;
        }

        // Validate Indian mobile number
        if (!this.validateMobileNumber(mobileNumber)) {
            this.showError('mobileError', 'Please enter a valid Indian mobile number (+91-XXXXXXXXXX)');
            return;
        }

        // Store user data
        this.currentUser = {
            mobile: mobileNumber,
            name: fullName
        };

        console.log('User logged in:', this.currentUser);

        // Switch to dashboard
        this.showDashboard();
    }

    validateMobileNumber(mobile) {
        // More flexible validation for Indian mobile numbers
        const cleanMobile = mobile.replace(/[\s\-\+]/g, '');
        const indianMobileRegex = /^(91)?[6-9]\d{9}$/;
        return indianMobileRegex.test(cleanMobile);
    }

    showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            setTimeout(() => {
                errorElement.style.display = 'none';
            }, 5000);
        }
    }

    showDashboard() {
        const loginScreen = document.getElementById('loginScreen');
        const dashboardScreen = document.getElementById('dashboardScreen');
        
        if (loginScreen && dashboardScreen) {
            loginScreen.classList.remove('active');
            dashboardScreen.classList.add('active');
            
            // Set user name
            const userNameElement = document.getElementById('userName');
            if (userNameElement && this.currentUser) {
                userNameElement.textContent = this.currentUser.name;
            }
            
            // Update stats and render hospitals
            this.updateStats();
            this.renderHospitals();
            this.updateLanguage();
        }
    }

    updateStats() {
        const totalBeds = this.hospitals.reduce((sum, hospital) => {
            return sum + hospital.beds.general.available + hospital.beds.icu.available + 
                   hospital.beds.emergency.available + hospital.beds.maternity.available;
        }, 0);
        
        const totalDoctors = this.hospitals.reduce((sum, hospital) => sum + hospital.doctors.length, 0);
        const totalNurses = this.hospitals.reduce((sum, hospital) => sum + hospital.nurses.length, 0);
        const totalHospitals = this.hospitals.length;

        const elements = {
            totalBeds: document.getElementById('totalBeds'),
            totalDoctors: document.getElementById('totalDoctors'),
            totalNurses: document.getElementById('totalNurses'),
            totalHospitals: document.getElementById('totalHospitals')
        };

        if (elements.totalBeds) elements.totalBeds.textContent = totalBeds;
        if (elements.totalDoctors) elements.totalDoctors.textContent = totalDoctors;
        if (elements.totalNurses) elements.totalNurses.textContent = totalNurses;
        if (elements.totalHospitals) elements.totalHospitals.textContent = totalHospitals;
    }

    renderHospitals() {
        const container = document.getElementById('hospitalsList');
        if (!container) return;
        
        container.innerHTML = '';

        this.filteredHospitals.forEach(hospital => {
            const hospitalCard = this.createHospitalCard(hospital);
            container.appendChild(hospitalCard);
        });

        // Update map view if active
        if (this.currentView === 'map') {
            this.renderMapView();
        }
    }

    createHospitalCard(hospital) {
        const card = document.createElement('div');
        card.className = 'hospital-card';
        card.onclick = () => this.showHospitalDetails(hospital.id);

        const totalAvailable = hospital.beds.general.available + hospital.beds.icu.available + 
                             hospital.beds.emergency.available + hospital.beds.maternity.available;

        card.innerHTML = `
            <div class="hospital-header">
                <div>
                    <h3 class="hospital-name">${hospital.name}</h3>
                    <p class="hospital-type">${hospital.type}</p>
                </div>
                <div class="hospital-rating">
                    ⭐ ${hospital.rating}
                </div>
            </div>
            
            <div class="hospital-info">
                <div class="info-row">
                    <span>📍</span>
                    <span>${hospital.distance} km away</span>
                </div>
                <div class="info-row">
                    <span>📞</span>
                    <span>${hospital.phone}</span>
                </div>
                ${hospital.emergency_services ? '<div class="emergency-badge">🚨 Emergency Services</div>' : ''}
            </div>
            
            <div class="beds-availability">
                <div class="bed-type">
                    <span>🛏️ General</span>
                    <span class="bed-count ${this.getBedCountClass(hospital.beds.general.available)}">${hospital.beds.general.available}</span>
                </div>
                <div class="bed-type">
                    <span>🚨 ICU</span>
                    <span class="bed-count ${this.getBedCountClass(hospital.beds.icu.available)}">${hospital.beds.icu.available}</span>
                </div>
                <div class="bed-type">
                    <span>⚡ Emergency</span>
                    <span class="bed-count ${this.getBedCountClass(hospital.beds.emergency.available)}">${hospital.beds.emergency.available}</span>
                </div>
                <div class="bed-type">
                    <span>👶 Maternity</span>
                    <span class="bed-count ${this.getBedCountClass(hospital.beds.maternity.available)}">${hospital.beds.maternity.available}</span>
                </div>
            </div>
        `;

        return card;
    }

    getBedCountClass(count) {
        if (count === 0) return 'low';
        if (count <= 5) return 'medium';
        return '';
    }

    showHospitalDetails(hospitalId) {
        const hospital = this.hospitals.find(h => h.id === hospitalId);
        if (!hospital) return;

        this.selectedHospital = hospital;

        // Populate modal elements with null checks
        const elements = {
            modalHospitalName: document.getElementById('modalHospitalName'),
            modalAddress: document.getElementById('modalAddress'),
            modalPhone: document.getElementById('modalPhone'),
            modalType: document.getElementById('modalType'),
            modalDistance: document.getElementById('modalDistance'),
            modalRating: document.getElementById('modalRating')
        };

        if (elements.modalHospitalName) elements.modalHospitalName.textContent = hospital.name;
        if (elements.modalAddress) elements.modalAddress.textContent = hospital.address;
        if (elements.modalPhone) elements.modalPhone.textContent = hospital.phone;
        if (elements.modalType) elements.modalType.textContent = hospital.type;
        if (elements.modalDistance) elements.modalDistance.textContent = `${hospital.distance} km`;
        if (elements.modalRating) elements.modalRating.textContent = `⭐ ${hospital.rating}`;

        // Show beds tab by default
        this.showTab('beds');

        // Populate beds information
        this.populateBedsTab(hospital);

        // Show modal
        const modal = document.getElementById('hospitalModal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    populateBedsTab(hospital) {
        const bedsInfo = document.getElementById('bedsInfo');
        if (!bedsInfo) return;
        
        bedsInfo.innerHTML = `
            <div class="bed-info-grid">
                <div class="bed-info-card">
                    <h4>🛏️ General Ward</h4>
                    <div class="bed-availability">${hospital.beds.general.available}/${hospital.beds.general.total}</div>
                </div>
                <div class="bed-info-card">
                    <h4>🚨 ICU</h4>
                    <div class="bed-availability">${hospital.beds.icu.available}/${hospital.beds.icu.total}</div>
                </div>
                <div class="bed-info-card">
                    <h4>⚡ Emergency</h4>
                    <div class="bed-availability">${hospital.beds.emergency.available}/${hospital.beds.emergency.total}</div>
                </div>
                <div class="bed-info-card">
                    <h4>👶 Maternity</h4>
                    <div class="bed-availability">${hospital.beds.maternity.available}/${hospital.beds.maternity.total}</div>
                </div>
            </div>
        `;
    }

    showTab(tabName) {
        // Hide all tabs
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Show selected tab
        const tabContent = document.getElementById(`${tabName}Tab`);
        const tabButton = document.querySelector(`[onclick*="showTab('${tabName}')"]`);
        
        if (tabContent) tabContent.classList.add('active');
        if (tabButton) tabButton.classList.add('active');

        // Populate tab content
        if (tabName === 'doctors' && this.selectedHospital) {
            this.populateDoctorsTab(this.selectedHospital);
        } else if (tabName === 'nurses' && this.selectedHospital) {
            this.populateNursesTab(this.selectedHospital);
        }
    }

    populateDoctorsTab(hospital) {
        const doctorsInfo = document.getElementById('doctorsInfo');
        if (!doctorsInfo) return;
        
        doctorsInfo.innerHTML = hospital.doctors.map(doctor => `
            <div class="doctor-card">
                <h4>${doctor.name}</h4>
                <div class="doctor-specialty">${doctor.specialty}</div>
                <div class="doctor-info">
                    <p><strong>Qualification:</strong> ${doctor.qualification}</p>
                    <p><strong>Experience:</strong> ${doctor.experience} years</p>
                    <p><strong>Available:</strong> ${doctor.available_hours}</p>
                    <p><strong>Consultation Fee:</strong> ${doctor.consultation_fee}</p>
                </div>
                <div class="consultation-actions">
                    <button class="btn btn--primary btn--sm" onclick="bookConsultation('doctor', '${doctor.phone}')">
                        📞 Call Now
                    </button>
                    <button class="btn btn--outline btn--sm" onclick="scheduleAppointment('${doctor.name}')">
                        📅 Schedule
                    </button>
                </div>
            </div>
        `).join('');
    }

    populateNursesTab(hospital) {
        const nursesInfo = document.getElementById('nursesInfo');
        if (!nursesInfo) return;
        
        nursesInfo.innerHTML = hospital.nurses.map(nurse => `
            <div class="nurse-card">
                <h4>${nurse.name}</h4>
                <div class="nurse-designation">${nurse.designation}</div>
                <div class="nurse-info">
                    <p><strong>Qualification:</strong> ${nurse.qualification}</p>
                    <p><strong>Registration No:</strong> ${nurse.reg_no}</p>
                    <p><strong>Services:</strong> ${nurse.services.join(', ')}</p>
                </div>
                <div class="consultation-actions">
                    <button class="btn btn--primary btn--sm" onclick="bookConsultation('nurse', '${nurse.phone}')">
                        📞 Contact
                    </button>
                    <button class="btn btn--outline btn--sm" onclick="bookHomeNursing('${nurse.name}')">
                        🏠 Home Service
                    </button>
                </div>
            </div>
        `).join('');
    }

    bookBed() {
        const hospitalModal = document.getElementById('hospitalModal');
        const bookingModal = document.getElementById('bookingModal');
        
        if (hospitalModal) hospitalModal.classList.add('hidden');
        if (bookingModal) bookingModal.classList.remove('hidden');
    }

    handleBooking(e) {
        e.preventDefault();
        
        const bookingData = {
            patientName: document.getElementById('patientName')?.value || '',
            patientAge: document.getElementById('patientAge')?.value || '',
            patientGender: document.getElementById('patientGender')?.value || '',
            bedType: document.getElementById('bookingBedType')?.value || '',
            contactNumber: document.getElementById('contactNumber')?.value || '',
            hospital: this.selectedHospital?.name || '',
            bookingId: 'NGP' + Date.now(),
            bookingTime: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
        };

        // Update bed availability
        if (this.selectedHospital && this.selectedHospital.beds[bookingData.bedType]) {
            this.selectedHospital.beds[bookingData.bedType].available--;
        }

        // Show success modal
        this.showBookingSuccess(bookingData);
    }

    showBookingSuccess(bookingData) {
        const bookingModal = document.getElementById('bookingModal');
        const successModal = document.getElementById('successModal');
        
        if (bookingModal) bookingModal.classList.add('hidden');
        
        const confirmationDetails = document.getElementById('confirmationDetails');
        if (confirmationDetails) {
            confirmationDetails.innerHTML = `
                <div class="confirmation-details">
                    <h4>Booking Confirmed!</h4>
                    <p><strong>Booking ID:</strong> ${bookingData.bookingId}</p>
                    <p><strong>Hospital:</strong> ${bookingData.hospital}</p>
                    <p><strong>Patient:</strong> ${bookingData.patientName}</p>
                    <p><strong>Bed Type:</strong> ${bookingData.bedType}</p>
                    <p><strong>Contact:</strong> ${bookingData.contactNumber}</p>
                    <p><strong>Time:</strong> ${bookingData.bookingTime}</p>
                    <hr>
                    <p><strong>Hospital Contact:</strong> ${this.selectedHospital?.phone || ''}</p>
                    <p>Please reach the hospital within 2 hours with this booking ID and valid ID proof.</p>
                </div>
            `;
        }
        
        if (successModal) successModal.classList.remove('hidden');
        
        // Update displays
        this.updateStats();
        this.renderHospitals();
    }

    applyFilters() {
        const bedTypeFilter = document.getElementById('bedTypeFilter')?.value || '';
        const specialtyFilter = document.getElementById('specialtyFilter')?.value || '';
        const distanceFilter = document.getElementById('distanceFilter')?.value || '';

        this.filteredHospitals = this.hospitals.filter(hospital => {
            let matchesBedType = true;
            let matchesSpecialty = true;
            let matchesDistance = true;

            if (bedTypeFilter) {
                matchesBedType = hospital.beds[bedTypeFilter] && hospital.beds[bedTypeFilter].available > 0;
            }

            if (specialtyFilter) {
                matchesSpecialty = hospital.specialties.some(specialty => 
                    specialty.toLowerCase().includes(specialtyFilter.toLowerCase())
                );
            }

            if (distanceFilter) {
                matchesDistance = hospital.distance <= parseInt(distanceFilter);
            }

            return matchesBedType && matchesSpecialty && matchesDistance;
        });

        this.renderHospitals();
    }

    toggleView(view) {
        this.currentView = view;
        
        const hospitalsList = document.getElementById('hospitalsList');
        const hospitalsMap = document.getElementById('hospitalsMap');
        const listViewBtn = document.getElementById('listViewBtn');
        const mapViewBtn = document.getElementById('mapViewBtn');
        
        if (view === 'list') {
            if (hospitalsList) hospitalsList.classList.remove('hidden');
            if (hospitalsMap) hospitalsMap.classList.add('hidden');
            if (listViewBtn) listViewBtn.classList.add('active');
            if (mapViewBtn) mapViewBtn.classList.remove('active');
        } else {
            if (hospitalsList) hospitalsList.classList.add('hidden');
            if (hospitalsMap) hospitalsMap.classList.remove('hidden');
            if (listViewBtn) listViewBtn.classList.remove('active');
            if (mapViewBtn) mapViewBtn.classList.add('active');
            this.renderMapView();
        }
    }

    renderMapView() {
        const mapPoints = document.getElementById('mapPoints');
        if (!mapPoints) return;
        
        mapPoints.innerHTML = this.filteredHospitals.map(hospital => `
            <div class="map-point" onclick="app.showHospitalDetails(${hospital.id})">
                <h4>${hospital.name}</h4>
                <p>📍 ${hospital.distance} km</p>
                <p>🛏️ ${hospital.beds.general.available + hospital.beds.icu.available + hospital.beds.emergency.available + hospital.beds.maternity.available} beds</p>
            </div>
        `).join('');
    }

    showEmergency() {
        const emergencyModal = document.getElementById('emergencyModal');
        if (emergencyModal) {
            emergencyModal.classList.remove('hidden');
        }
    }

    callEmergency(number) {
        window.open(`tel:${number}`, '_self');
    }

    findNearestHospital() {
        const nearestHospitals = [...this.hospitals]
            .filter(h => h.emergency_services)
            .sort((a, b) => a.distance - b.distance)
            .slice(0, 3);

        const emergencyHospitals = document.getElementById('emergencyHospitals');
        if (emergencyHospitals) {
            emergencyHospitals.innerHTML = `
                <h4>Nearest Emergency Hospitals:</h4>
                ${nearestHospitals.map(hospital => `
                    <div class="hospital-card" onclick="app.showHospitalDetails(${hospital.id})">
                        <h5>${hospital.name}</h5>
                        <p>📍 ${hospital.distance} km | 📞 ${hospital.phone}</p>
                        <p>🛏️ Emergency Beds: ${hospital.beds.emergency.available}</p>
                    </div>
                `).join('')}
            `;
        }
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'hi' : 'en';
        this.updateLanguage();
    }

    updateLanguage() {
        const elements = document.querySelectorAll('[data-en][data-hi]');
        elements.forEach(element => {
            const text = element.getAttribute(`data-${this.currentLanguage}`);
            if (text) {
                element.textContent = text;
            }
        });

        // Update language toggle buttons
        const langToggle = document.getElementById('langToggle');
        const langToggleDash = document.getElementById('langToggleDash');
        
        if (langToggle) langToggle.textContent = this.currentLanguage === 'en' ? 'हिंदी' : 'English';
        if (langToggleDash) langToggleDash.textContent = this.currentLanguage === 'en' ? 'हिंदी' : 'English';
    }

    updateBedAvailability() {
        // Simulate real-time bed availability changes
        this.hospitals.forEach(hospital => {
            Object.keys(hospital.beds).forEach(bedType => {
                const bed = hospital.beds[bedType];
                const change = Math.floor(Math.random() * 5) - 2; // Random change between -2 and +2
                bed.available = Math.max(0, Math.min(bed.total, bed.available + change));
            });
        });

        // Update displays
        this.updateStats();
        this.renderHospitals();

        // Show notification
        this.showNotification('Bed availability updated');
    }

    showNotification(message) {
        // Create temporary notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--color-primary);
            color: var(--color-btn-primary-text);
            padding: var(--space-12) var(--space-16);
            border-radius: var(--radius-base);
            z-index: 1001;
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    startRealTimeUpdates() {
        // Update bed availability every 5 minutes
        setInterval(() => {
            this.updateBedAvailability();
        }, 300000);
    }

    closeModal() {
        const modal = document.getElementById('hospitalModal');
        if (modal) modal.classList.add('hidden');
    }

    closeBookingModal() {
        const modal = document.getElementById('bookingModal');
        const form = document.getElementById('bookingForm');
        if (modal) modal.classList.add('hidden');
        if (form) form.reset();
    }

    closeEmergencyModal() {
        const modal = document.getElementById('emergencyModal');
        if (modal) modal.classList.add('hidden');
    }

    closeSuccessModal() {
        const modal = document.getElementById('successModal');
        if (modal) modal.classList.add('hidden');
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.add('hidden');
        });
    }

    logout() {
        this.currentUser = null;
        const dashboardScreen = document.getElementById('dashboardScreen');
        const loginScreen = document.getElementById('loginScreen');
        const loginForm = document.getElementById('loginForm');
        
        if (dashboardScreen) dashboardScreen.classList.remove('active');
        if (loginScreen) loginScreen.classList.add('active');
        if (loginForm) loginForm.reset();
    }
}

// Global functions for HTML onclick events
function toggleLanguage() {
    if (window.app) window.app.toggleLanguage();
}

function showTab(tabName) {
    if (window.app) window.app.showTab(tabName);
}

function toggleView(view) {
    if (window.app) window.app.toggleView(view);
}

function bookBed() {
    if (window.app) window.app.bookBed();
}

function closeModal() {
    if (window.app) window.app.closeModal();
}

function closeBookingModal() {
    if (window.app) window.app.closeBookingModal();
}

function showEmergency() {
    if (window.app) window.app.showEmergency();
}

function closeEmergencyModal() {
    if (window.app) window.app.closeEmergencyModal();
}

function closeSuccessModal() {
    if (window.app) window.app.closeSuccessModal();
}

function callEmergency(number) {
    if (window.app) window.app.callEmergency(number);
}

function findNearestHospital() {
    if (window.app) window.app.findNearestHospital();
}

function logout() {
    if (window.app) window.app.logout();
}

function bookConsultation(type, phone) {
    window.open(`tel:${phone}`, '_self');
}

function scheduleAppointment(doctorName) {
    alert(`Scheduling appointment with ${doctorName}. You will be contacted shortly.`);
}

function bookHomeNursing(nurseName) {
    alert(`Home nursing service request for ${nurseName} has been submitted. You will be contacted within 2 hours.`);
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new HospitalApp();
});

// Also initialize if script loads after DOM
if (document.readyState !== 'loading') {
    window.app = new HospitalApp();
}
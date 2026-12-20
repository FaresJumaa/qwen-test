// Doctor data with codes
const doctors = [
    { id: '002', name: 'Dr. Ahmed Al-Mutairi', specialty: 'Cardiology' },
    { id: '154', name: 'Dr. Fatima Al-Shehri', specialty: 'Pediatrics' },
    { id: '321', name: 'Dr. Khalid Al-Dosari', specialty: 'Neurology' },
    { id: '456', name: 'Dr. Layla Al-Harbi', specialty: 'Orthopedics' },
    { id: '789', name: 'Dr. Mohammed Al-Zahrani', specialty: 'Dermatology' }
];

// Language translations
const translations = {
    en: {
        pageTitle: 'Book an Appointment',
        nameLabel: 'Patient Name',
        phoneLabel: 'Phone Number',
        doctorLabel: 'Doctor',
        dateLabel: 'Date',
        timeLabel: 'Time',
        submitButton: 'Book Appointment',
        appointmentsTitle: 'Appointments',
        nameHeader: 'Patient Name',
        doctorHeader: 'Doctor',
        dateHeader: 'Date',
        timeHeader: 'Time',
        actionsHeader: 'Actions',
        nameError: 'Please enter patient name',
        phoneError: 'Please enter a valid Saudi phone number (05xxxxxxxx)',
        doctorError: 'Please select a doctor',
        dateError: 'Please select a date',
        timeError: 'Please select a time',
        langButton: 'العربية',
        deleteButton: 'Delete',
        noAppointments: 'No appointments scheduled'
    },
    ar: {
        pageTitle: 'حجز موعد',
        nameLabel: 'اسم المريض',
        phoneLabel: 'رقم الهاتف',
        doctorLabel: 'الطبيب',
        dateLabel: 'التاريخ',
        timeLabel: 'الوقت',
        submitButton: 'حجز الموعد',
        appointmentsTitle: 'المواعيد',
        nameHeader: 'اسم المريض',
        doctorHeader: 'الطبيب',
        dateHeader: 'التاريخ',
        timeHeader: 'الوقت',
        actionsHeader: 'الإجراءات',
        nameError: 'الرجاء إدخال اسم المريض',
        phoneError: 'الرجاء إدخال رقم الهاتف السعودي الصحيح (05xxxxxxxx)',
        doctorError: 'الرجاء اختيار طبيب',
        dateError: 'الرجاء اختيار تاريخ',
        timeError: 'الرجاء اختيار وقت',
        langButton: 'English',
        deleteButton: 'حذف',
        noAppointments: 'لا توجد مواعيد مجدولة'
    }
};

let currentLanguage = 'en';
let appointments = JSON.parse(localStorage.getItem('appointments')) || [];

// DOM Elements
const form = document.getElementById('appointmentForm');
const languageToggle = document.getElementById('languageToggle');
const langButton = document.getElementById('langButton');
const appointmentsList = document.getElementById('appointmentsList');
const doctorSelect = document.getElementById('doctor');

// Initialize
function init() {
    loadDoctors();
    loadAppointments();
    setupEventListeners();
    updateLanguage();
}

// Load doctors into dropdown
function loadDoctors() {
    doctors.forEach(doctor => {
        const option = document.createElement('option');
        option.value = doctor.id;
        option.textContent = `${doctor.name} (${doctor.id})`;
        doctorSelect.appendChild(option);
    });
}

// Load appointments from localStorage
function loadAppointments() {
    appointmentsList.innerHTML = '';
    
    if (appointments.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `<td colspan="5">${translations[currentLanguage].noAppointments}</td>`;
        appointmentsList.appendChild(emptyRow);
        return;
    }
    
    appointments.forEach((appointment, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${appointment.patientName}</td>
            <td>${appointment.doctorName}</td>
            <td>${appointment.date}</td>
            <td>${appointment.time}</td>
            <td><button class="delete-btn" data-index="${index}">${translations[currentLanguage].deleteButton}</button></td>
        `;
        appointmentsList.appendChild(row);
    });
}

// Setup event listeners
function setupEventListeners() {
    form.addEventListener('submit', handleFormSubmit);
    langButton.addEventListener('click', toggleLanguage);
    document.addEventListener('click', handleDeleteClick);
    
    // Add search functionality to doctor select
    doctorSelect.addEventListener('input', handleDoctorSearch);
    
    // Set min date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').min = today;
}

// Handle doctor search
function handleDoctorSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const options = doctorSelect.options;
    
    for (let i = 0; i < options.length; i++) {
        const option = options[i];
        const text = option.textContent.toLowerCase();
        const value = option.value.toLowerCase();
        
        if (text.includes(searchTerm) || value.includes(searchTerm)) {
            option.style.display = '';
        } else {
            option.style.display = 'none';
        }
    }
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Reset errors
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    
    // Validate form
    const isValid = validateForm();
    
    if (isValid) {
        const formData = new FormData(form);
        const appointment = {
            patientName: formData.get('patientName'),
            phone: formData.get('phone'),
            doctorId: formData.get('doctor'),
            doctorName: getDoctorName(formData.get('doctor')),
            date: formData.get('date'),
            time: formData.get('time'),
            id: Date.now().toString()
        };
        
        // Save appointment
        appointments.push(appointment);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        
        // Update UI
        loadAppointments();
        form.reset();
    }
}

// Validate form
function validateForm() {
    let isValid = true;
    
    // Patient name validation
    const patientName = document.getElementById('patientName').value.trim();
    if (!patientName) {
        document.getElementById('nameError').textContent = translations[currentLanguage].nameError;
        isValid = false;
    }
    
    // Phone validation (Saudi format)
    const phone = document.getElementById('phone').value.trim();
    const phoneRegex = /^05\d{8}$/;
    if (!phoneRegex.test(phone)) {
        document.getElementById('phoneError').textContent = translations[currentLanguage].phoneError;
        isValid = false;
    }
    
    // Doctor validation
    const doctor = document.getElementById('doctor').value;
    if (!doctor) {
        document.getElementById('doctorError').textContent = translations[currentLanguage].doctorError;
        isValid = false;
    }
    
    // Date validation
    const date = document.getElementById('date').value;
    if (!date) {
        document.getElementById('dateError').textContent = translations[currentLanguage].dateError;
        isValid = false;
    }
    
    // Time validation
    const time = document.getElementById('time').value;
    if (!time) {
        document.getElementById('timeError').textContent = translations[currentLanguage].timeError;
        isValid = false;
    }
    
    return isValid;
}

// Get doctor name by ID
function getDoctorName(doctorId) {
    const doctor = doctors.find(d => d.id === doctorId);
    return doctor ? doctor.name : '';
}

// Handle delete click
function handleDeleteClick(e) {
    if (e.target.classList.contains('delete-btn')) {
        const index = e.target.dataset.index;
        appointments.splice(index, 1);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        loadAppointments();
    }
}

// Toggle language
function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    updateLanguage();
}

// Update language
function updateLanguage() {
    const trans = translations[currentLanguage];
    
    document.title = trans.pageTitle;
    document.getElementById('pageTitle').textContent = trans.pageTitle;
    document.getElementById('nameLabel').textContent = trans.nameLabel;
    document.getElementById('phoneLabel').textContent = trans.phoneLabel;
    document.getElementById('doctorLabel').textContent = trans.doctorLabel;
    document.getElementById('dateLabel').textContent = trans.dateLabel;
    document.getElementById('timeLabel').textContent = trans.timeLabel;
    document.getElementById('submitButton').textContent = trans.submitButton;
    document.getElementById('appointmentsTitle').textContent = trans.appointmentsTitle;
    document.getElementById('nameHeader').textContent = trans.nameHeader;
    document.getElementById('doctorHeader').textContent = trans.doctorHeader;
    document.getElementById('dateHeader').textContent = trans.dateHeader;
    document.getElementById('timeHeader').textContent = trans.timeHeader;
    document.getElementById('actionsHeader').textContent = trans.actionsHeader;
    document.getElementById('langButton').textContent = trans.langButton;
    
    // Update direction
    document.body.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
    
    // Update placeholder
    document.getElementById('phone').placeholder = currentLanguage === 'ar' ? '05xxxxxxxx' : '05xxxxxxxx';
}

// Initialize the app
init();

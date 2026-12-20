index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Appointment Booking</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="language-toggle" id="languageToggle">
            <button id="langButton">العربية</button>
        </div>
        
        <h1 id="pageTitle">Book an Appointment</h1>
        
        <form id="appointmentForm">
            <div class="form-group">
                <label for="patientName" id="nameLabel">Patient Name</label>
                <input type="text" id="patientName" name="patientName" required>
                <span class="error-message" id="nameError"></span>
            </div>
            
            <div class="form-group">
                <label for="phone" id="phoneLabel">Phone Number</label>
                <input type="tel" id="phone" name="phone" required placeholder="05xxxxxxxx">
                <span class="error-message" id="phoneError"></span>
            </div>
            
            <div class="form-group">
                <label for="doctor" id="doctorLabel">Doctor</label>
                <select id="doctor" name="doctor" required>
                    <option value="">Select a doctor</option>
                </select>
                <span class="error-message" id="doctorError"></span>
            </div>
            
            <div class="form-group">
                <label for="date" id="dateLabel">Date</label>
                <input type="date" id="date" name="date" required>
                <span class="error-message" id="dateError"></span>
            </div>
            
            <div class="form-group">
                <label for="time" id="timeLabel">Time</label>
                <input type="time" id="time" name="time" required>
                <span class="error-message" id="timeError"></span>
            </div>
            
            <button type="submit" id="submitButton">Book Appointment</button>
        </form>
        
        <div class="appointments-section">
            <h2 id="appointmentsTitle">Appointments</h2>
            <table id="appointmentsTable">
                <thead>
                    <tr>
                        <th id="nameHeader">Patient Name</th>
                        <th id="doctorHeader">Doctor</th>
                        <th id="dateHeader">Date</th>
                        <th id="timeHeader">Time</th>
                        <th id="actionsHeader">Actions</th>
                    </tr>
                </thead>
                <tbody id="appointmentsList">
                    <!-- Appointments will be populated here -->
                </tbody>
            </table>
        </div>
    </div>
    
    <script src="app.js"></script>
</body>
</html>
```
style.css
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background-color: #f5f7fa;
    color: #333;
    padding: 20px;
    min-height: 100vh;
}

.container {
    max-width: 800px;
    margin: 0 auto;
    background: white;
    border-radius: 10px;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
    padding: 30px;
    transition: all 0.3s ease;
}

.language-toggle {
    text-align: right;
    margin-bottom: 20px;
}

#langButton {
    background: #007bff;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 5px;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.3s;
}

#langButton:hover {
    background: #0056b3;
}

h1 {
    text-align: center;
    margin-bottom: 30px;
    color: #2c3e50;
}

form {
    margin-bottom: 40px;
}

.form-group {
    margin-bottom: 20px;
}

label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: #555;
}

input, select {
    width: 100%;
    padding: 12px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 16px;
    transition: border-color 0.3s;
}

input:focus, select:focus {
    border-color: #007bff;
    outline: none;
}

input::placeholder {
    color: #aaa;
}

.error-message {
    color: #e74c3c;
    font-size: 14px;
    margin-top: 5px;
    display: block;
    min-height: 20px;
}

button {
    background: #28a745;
    color: white;
    border: none;
    padding: 14px 20px;
    border-radius: 5px;
    font-size: 16px;
    cursor: pointer;
    width: 100%;
    font-weight: 600;
    transition: background 0.3s;
}

button:hover {
    background: #218838;
}

.appointments-section {
    margin-top: 30px;
}

table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    background: #f8f9fa;
    border-radius: 5px;
    overflow: hidden;
}

th, td {
    padding: 15px;
    text-align: left;
    border-bottom: 1px solid #ddd;
}

th {
    background: #343a40;
    color: white;
    font-weight: 600;
}

tr:hover {
    background: #e9ecef;
}

.delete-btn {
    background: #dc3545;
    color: white;
    border: none;
    padding: 8px 12px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.3s;
}

.delete-btn:hover {
    background: #c82333;
}

/* RTL styles */
body[dir="rtl"] .container {
    text-align: right;
}

body[dir="rtl"] .language-toggle {
    text-align: left;
}

body[dir="rtl"] label {
    text-align: right;
}

body[dir="rtl"] th, body[dir="rtl"] td {
    text-align: right;
}

body[dir="rtl"] input, body[dir="rtl"] select {
    direction: rtl;
}

/* Responsive design */
@media (max-width: 768px) {
    .container {
        padding: 20px;
        margin: 10px;
    }
    
    h1 {
        font-size: 24px;
    }
    
    .form-group {
        margin-bottom: 15px;
    }
    
    input, select {
        padding: 10px;
        font-size: 14px;
    }
    
    button {
        padding: 12px;
        font-size: 14px;
    }
    
    th, td {
        padding: 10px;
        font-size: 14px;
    }
}

@media (max-width: 480px) {
    .container {
        padding: 15px;
        margin: 5px;
    }
    
    h1 {
        font-size: 20px;
        margin-bottom: 20px;
    }
    
    .form-group {
        margin-bottom: 12px;
    }
    
    input, select {
        padding: 8px;
        font-size: 14px;
    }
    
    button {
        padding: 10px;
        font-size: 14px;
    }
    
    th, td {
        padding: 8px;
        font-size: 12px;
    }
}

@media (max-width: 360px) {
    body {
        padding: 10px;
    }
    
    .container {
        padding: 10px;
        margin: 5px;
    }
    
    h1 {
        font-size: 18px;
        margin-bottom: 15px;
    }
    
    .form-group {
        margin-bottom: 10px;
    }
    
    input, select {
        padding: 6px;
        font-size: 14px;
    }
    
    button {
        padding: 8px;
        font-size: 14px;
    }
    
    th, td {
        padding: 6px;
        font-size: 12px;
    }
    
    #langButton {
        padding: 6px 12px;
        font-size: 12px;
    }
}
```
app.js
```javascript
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
```
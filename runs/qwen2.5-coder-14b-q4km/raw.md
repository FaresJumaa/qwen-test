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
        <button id="lang-toggle">العربية</button>
        <form id="appointment-form">
            <div class="form-group">
                <label for="patient-name">Patient Name</label>
                <input type="text" id="patient-name" name="patient-name" required>
                <span class="error" id="name-error"></span>
            </div>
            <div class="form-group">
                <label for="phone">Phone (05xxxxxxxx)</label>
                <input type="tel" id="phone" name="phone" pattern="05\d{8}" required>
                <span class="error" id="phone-error"></span>
            </div>
            <div class="form-group">
                <label for="doctor">Doctor</label>
                <input list="doctors" id="doctor" name="doctor" required>
                <datalist id="doctors">
                    <option value="002 - Dr. Ahmad">
                    <option value="154 - Dr. Mona">
                    <option value="201 - Dr. Ali">
                    <option value="303 - Dr. Fatima">
                    <option value="404 - Dr. Khaled">
                </datalist>
                <span class="error" id="doctor-error"></span>
            </div>
            <div class="form-group">
                <label for="date">Date</label>
                <input type="date" id="date" name="date" required>
                <span class="error" id="date-error"></span>
            </div>
            <div class="form-group">
                <label for="time">Time</label>
                <input type="time" id="time" name="time" required>
                <span class="error" id="time-error"></span>
            </div>
            <button type="submit">Book Appointment</button>
        </form>
        <table id="appointments-table">
            <thead>
                <tr>
                    <th>Patient Name</th>
                    <th>Phone</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                <!-- Appointments will be listed here -->
            </tbody>
        </table>
    </div>
    <script src="app.js"></script>
</body>
</html>
```

style.css
```css
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    direction: ltr;
    transition: direction 0.3s;
}

.container {
    max-width: 600px;
    margin: 20px auto;
    padding: 20px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.form-group {
    margin-bottom: 15px;
}

label {
    display: block;
    margin-bottom: 5px;
}

input[type="text"],
input[type="tel"],
input[type="date"],
input[type="time"] {
    width: 100%;
    padding: 8px;
    box-sizing: border-box;
}

.error {
    color: red;
    font-size: 0.9em;
}

button {
    padding: 10px 15px;
    background-color: #007BFF;
    color: white;
    border: none;
    cursor: pointer;
}

button:hover {
    background-color: #0056b3;
}

#lang-toggle {
    position: absolute;
    top: 10px;
    right: 10px;
    padding: 5px 10px;
    background-color: #28a745;
    color: white;
    border: none;
    cursor: pointer;
}

#lang-toggle:hover {
    background-color: #218838;
}

table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
}

th, td {
    padding: 10px;
    text-align: left;
    border-bottom: 1px solid #ddd;
}

th {
    background-color: #f2f2f2;
}

@media (max-width: 360px) {
    .container {
        padding: 10px;
    }
}
```

app.js
```javascript
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointment-form');
    const nameInput = document.getElementById('patient-name');
    const phoneInput = document.getElementById('phone');
    const doctorInput = document.getElementById('doctor');
    const dateInput = document.getElementById('date');
    const timeInput = document.getElementById('time');
    const nameError = document.getElementById('name-error');
    const phoneError = document.getElementById('phone-error');
    const doctorError = document.getElementById('doctor-error');
    const dateError = document.getElementById('date-error');
    const timeError = document.getElementById('time-error');
    const appointmentsTable = document.getElementById('appointments-table').getElementsByTagName('tbody')[0];
    const langToggle = document.getElementById('lang-toggle');

    const doctors = [
        { code: '002', name: 'Dr. Ahmad' },
        { code: '154', name: 'Dr. Mona' },
        { code: '201', name: 'Dr. Ali' },
        { code: '303', name: 'Dr. Fatima' },
        { code: '404', name: 'Dr. Khaled' }
    ];

    function validateForm() {
        let isValid = true;

        nameError.textContent = '';
        phoneError.textContent = '';
        doctorError.textContent = '';
        dateError.textContent = '';
        timeError.textContent = '';

        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required';
            isValid = false;
        }

        if (!phoneInput.value.match(/^05\d{8}$/)) {
            phoneError.textContent = 'Invalid phone number';
            isValid = false;
        }

        if (doctorInput.value.trim() === '') {
            doctorError.textContent = 'Doctor is required';
            isValid = false;
        }

        if (dateInput.value.trim() === '') {
            dateError.textContent = 'Date is required';
            isValid = false;
        }

        if (timeInput.value.trim() === '') {
            timeError.textContent = 'Time is required';
            isValid = false;
        }

        return isValid;
    }

    function saveAppointment(appointment) {
        let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments.push(appointment);
        localStorage.setItem('appointments', JSON.stringify(appointments));
    }

    function loadAppointments() {
        appointmentsTable.innerHTML = '';
        let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments.forEach((appointment, index) => {
            const row = appointmentsTable.insertRow();
            row.insertCell().textContent = appointment.name;
            row.insertCell().textContent = appointment.phone;
            row.insertCell().textContent = appointment.doctor;
            row.insertCell().textContent = appointment.date;
            row.insertCell().textContent = appointment.time;
            const deleteCell = row.insertCell();
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.onclick = () => deleteAppointment(index);
            deleteCell.appendChild(deleteButton);
        });
    }

    function deleteAppointment(index) {
        let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments.splice(index, 1);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        loadAppointments();
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (validateForm()) {
            const appointment = {
                name: nameInput.value,
                phone: phoneInput.value,
                doctor: doctorInput.value,
                date: dateInput.value,
                time: timeInput.value
            };
            saveAppointment(appointment);
            loadAppointments();
            form.reset();
        }
    });

    langToggle.addEventListener('click', () => {
        const currentLang = document.documentElement.lang;
        document.documentElement.lang = currentLang === 'en' ? 'ar' : 'en';
        document.body.dir = currentLang === 'en' ? 'rtl' : 'ltr';
        langToggle.textContent = currentLang === 'en' ? 'English' : 'العربية';
    });

    loadAppointments();
});
```
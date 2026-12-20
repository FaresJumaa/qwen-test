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

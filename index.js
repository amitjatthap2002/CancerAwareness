const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const formInputs = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    category: document.getElementById('category'),
    message: document.getElementById('message')
};


const validateForm = () => {
    clearErrors();
    let isValid = true;

    if (formInputs.name.value.trim() === '') {
        showError('nameError', 'Please enter your full name');
        isValid = false;
    } else if (formInputs.name.value.trim().length < 3) {
        showError('nameError', 'Name must be at least 3 characters long');
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formInputs.email.value.trim() === '') {
        showError('emailError', 'Please enter your email address');
        isValid = false;
    } else if (!emailPattern.test(formInputs.email.value)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }

    if (formInputs.category.value === '') {
        showError('categoryError', 'Please select how we can help');
        isValid = false;
    }

    if (formInputs.message.value.trim() === '') {
        showError('messageError', 'Please enter your message');
        isValid = false;
    } else if (formInputs.message.value.trim().length < 10) {
        showError('messageError', 'Message must be at least 10 characters long');
        isValid = false;
    }

    return isValid;
};


const showError = (errorId, message) => {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
    }
};

const clearErrors = () => {
    document.querySelectorAll('.error').forEach(error => {
        error.textContent = '';
    });
};


contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateForm()) {

        const formData = {
            name: formInputs.name.value.trim(),
            email: formInputs.email.value.trim(),
            phone: formInputs.phone.value.trim(),
            category: formInputs.category.value,
            message: formInputs.message.value.trim(),
            timestamp: new Date().toLocaleString()
        };

        storeFormData(formData);

        showSuccessMessage();

        contactForm.reset();

        setTimeout(() => {
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    }
});


const storeFormData = (data) => {
    let submissions = JSON.parse(localStorage.getItem('contactSubmissions')) || [];
    submissions.push(data);
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    console.log('Form data stored:', data);
};


const showSuccessMessage = () => {
    successMessage.classList.add('show');
    
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 5000);
};

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


formInputs.name.addEventListener('blur', () => {
    if (formInputs.name.value.trim() !== '') {
        document.getElementById('nameError').textContent = '';
    }
});

formInputs.email.addEventListener('blur', () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formInputs.email.value.trim() !== '' && emailPattern.test(formInputs.email.value)) {
        document.getElementById('emailError').textContent = '';
    }
});

formInputs.message.addEventListener('blur', () => {
    if (formInputs.message.value.trim().length >= 10) {
        document.getElementById('messageError').textContent = '';
    }
});

console.log('Cancer Awareness & Support Web Page Loaded Successfully!');
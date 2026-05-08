document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const radioOptions = document.querySelectorAll('.radio-option');

  // Handle radio button styling
  radioOptions.forEach(option => {
    const radioInput = option.querySelector('input[type="radio"]');
    
    // Add click listener to the option container
    option.addEventListener('click', () => {
      // Clear all selected classes
      radioOptions.forEach(opt => opt.classList.remove('selected'));
      // Add selected class to the clicked one
      option.classList.add('selected');
      // Check the radio input
      radioInput.checked = true;
    });

    // Also handle direct changes to the radio input (e.g. keyboard navigation)
    radioInput.addEventListener('change', () => {
      radioOptions.forEach(opt => opt.classList.remove('selected'));
      if (radioInput.checked) {
        option.classList.add('selected');
      }
    });
  });

  // Form validation
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // First Name
    const firstName = document.getElementById('first-name');
    if (!firstName.value.trim()) {
      showError(firstName);
      isValid = false;
    } else {
      removeError(firstName);
    }

    // Last Name
    const lastName = document.getElementById('last-name');
    if (!lastName.value.trim()) {
      showError(lastName);
      isValid = false;
    } else {
      removeError(lastName);
    }

    // Email
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
      showError(email);
      isValid = false;
    } else {
      removeError(email);
    }

    // Query Type
    const queryTypeContainer = document.querySelector('input[name="query-type"]').closest('.form-group');
    const queryTypeChecked = document.querySelector('input[name="query-type"]:checked');
    if (!queryTypeChecked) {
      queryTypeContainer.classList.add('has-error');
      isValid = false;
    } else {
      queryTypeContainer.classList.remove('has-error');
    }

    // Message
    const message = document.getElementById('message');
    if (!message.value.trim()) {
      showError(message);
      isValid = false;
    } else {
      removeError(message);
    }

    // Consent
    const consent = document.getElementById('consent');
    const consentContainer = consent.closest('.form-group');
    if (!consent.checked) {
      consentContainer.classList.add('has-error');
      isValid = false;
    } else {
      consentContainer.classList.remove('has-error');
    }

    // If valid, show toast and reset form
    if (isValid) {
      const toast = document.getElementById('success-toast');
      toast.classList.remove('hidden');
      form.reset();
      radioOptions.forEach(opt => opt.classList.remove('selected'));
      
      setTimeout(() => {
        toast.classList.add('hidden');
      }, 5000);
    }
  });

  function showError(inputElement) {
    inputElement.classList.add('error');
    inputElement.closest('.form-group').classList.add('has-error');
  }

  function removeError(inputElement) {
    inputElement.classList.remove('error');
    inputElement.closest('.form-group').classList.remove('has-error');
  }
});

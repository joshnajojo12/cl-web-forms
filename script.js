// cl-web-forms — script.js
// Modern, premium, event-driven form validation and dynamic UI enhancements.

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('regForm');
  
  // Custom Controls Reference
  const expInput = document.getElementById('experience');
  const expVal = document.getElementById('expVal');
  const bioTextarea = document.getElementById('bio');
  const bioCount = document.getElementById('bioCount');
  
  const favColorInput = document.getElementById('favColor');
  const colorPreview = document.getElementById('colorPreview');
  const colorHex = document.getElementById('colorHex');
  
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const togglePassBtn = document.getElementById('togglePassword');
  const toggleConfirmPassBtn = document.getElementById('toggleConfirmPassword');
  
  const dropzone = document.getElementById('dropzone');
  const fileInput = document.getElementById('resume');
  const fileDetails = document.getElementById('fileDetails');
  const fileNameSpan = document.getElementById('fileName');
  const fileSizeSpan = document.getElementById('fileSize');
  const removeFileBtn = document.getElementById('removeFile');
  
  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModal');

  // SVG Icon Templates for password toggles
  const eyeIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
  const eyeOffIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;

  // Regular Expressions
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+?[\d\s\-()]{10,20}$/; // Standard format validation

  // --- Dynamic UI State Synchronizations ---

  // 1. Synchronize Slider Range display
  expInput.addEventListener('input', () => {
    const val = expInput.value;
    expVal.textContent = val === '1' ? '1 year' : `${val} years`;
  });

  // 2. Synchronize Color Picker display
  favColorInput.addEventListener('input', () => {
    const color = favColorInput.value;
    colorPreview.style.backgroundColor = color;
    colorHex.textContent = color.toUpperCase();
  });

  // 3. Synchronize Bio Character Counter with warning & danger states
  bioTextarea.addEventListener('input', () => {
    const len = bioTextarea.value.length;
    bioCount.textContent = len;
    
    const counterContainer = bioCount.parentElement;
    counterContainer.classList.remove('warning', 'danger');
    
    if (len >= 285) {
      counterContainer.classList.add('danger');
    } else if (len >= 250) {
      counterContainer.classList.add('warning');
    }
  });

  // 4. Password Toggles Helper
  function bindPasswordToggle(input, button) {
    button.addEventListener('click', () => {
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      button.innerHTML = isPassword ? eyeOffIcon : eyeIcon;
    });
  }
  bindPasswordToggle(passwordInput, togglePassBtn);
  bindPasswordToggle(confirmPasswordInput, toggleConfirmPassBtn);

  // --- Validation Messaging Helpers ---

  function showError(fieldId, message) {
    const errorEl = document.getElementById(`err-${fieldId}`);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('active');
    }
    const inputEl = document.getElementById(fieldId);
    if (inputEl) {
      inputEl.style.borderColor = 'var(--error-color)';
    }
  }

  function clearError(fieldId) {
    const errorEl = document.getElementById(`err-${fieldId}`);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('active');
    }
    const inputEl = document.getElementById(fieldId);
    if (inputEl) {
      inputEl.style.borderColor = '';
    }
  }

  function validateUrl(urlStr) {
    if (!urlStr) return true;
    try {
      const url = new URL(urlStr);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
      return false;
    }
  }

  // --- File Drag and Drop / Input Upload Logic ---

  // Drag over states
  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
    }, false);
  });

  // Drop files
  dropzone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files.length > 0) {
      fileInput.files = files;
      handleFileSelected(files[0]);
    }
  });

  // Native input change
  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      handleFileSelected(fileInput.files[0]);
    }
  });

  // Format file size helper
  function formatBytes(bytes, decimals = 1) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  function handleFileSelected(file) {
    clearError('resume');
    
    // File validation
    const allowedExtensions = /\.(pdf|doc|docx)$/i;
    const allowedMimeTypes = [
      'application/pdf', 
      'application/msword', 
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    const maxSizeBytes = 5 * 1024 * 1024; // 5MB

    if (!allowedMimeTypes.includes(file.type) && !allowedExtensions.test(file.name)) {
      showError('resume', 'Invalid file type. Only PDF, DOC, and DOCX are allowed.');
      resetFileSelector();
      return;
    }

    if (file.size > maxSizeBytes) {
      showError('resume', 'File is too large. Maximum size is 5MB.');
      resetFileSelector();
      return;
    }

    // Display selected file info card
    fileNameSpan.textContent = file.name;
    fileSizeSpan.textContent = formatBytes(file.size);
    
    dropzone.classList.add('hidden');
    fileDetails.classList.remove('hidden');
  }

  function resetFileSelector() {
    fileInput.value = '';
    dropzone.classList.remove('hidden');
    fileDetails.classList.add('hidden');
  }

  removeFileBtn.addEventListener('click', () => {
    resetFileSelector();
    clearError('resume');
  });

  // --- Real-time Field Validations (on blur / change) ---

  const validations = {
    firstName: (val) => val.trim() === '' ? 'First name is required' : '',
    lastName: (val) => val.trim() === '' ? 'Last name is required' : '',
    email: (val) => {
      if (val.trim() === '') return 'Email address is required';
      if (!emailRegex.test(val.trim())) return 'Enter a valid email address';
      return '';
    },
    phone: (val) => {
      if (val.trim() === '') return 'Phone number is required';
      if (!phoneRegex.test(val.trim())) return 'Enter a valid phone number (10-20 digits)';
      return '';
    },
    age: (val) => {
      if (val === '') return 'Age is required';
      const ageNum = parseInt(val, 10);
      if (isNaN(ageNum) || ageNum < 18) return 'You must be at least 18 years old';
      return '';
    },
    username: (val) => val.trim() === '' ? 'Username is required' : '',
    password: (val) => {
      if (val === '') return 'Password is required';
      if (val.length < 8) return 'Password must be at least 8 characters';
      return '';
    },
    confirmPassword: (val) => {
      if (val === '') return 'Confirm password is required';
      if (val !== passwordInput.value) return 'Passwords do not match';
      return '';
    },
    portfolio: (val) => !validateUrl(val.trim()) ? 'Enter a valid URL (e.g. https://portfolio.com)' : '',
    linkedin: (val) => !validateUrl(val.trim()) ? 'Enter a valid URL (e.g. https://linkedin.com/in/user)' : '',
    terms: (val, checked) => !checked ? 'You must agree to the Terms and Conditions' : ''
  };

  // Bind live validation triggers
  Object.keys(validations).forEach(fieldId => {
    const input = document.getElementById(fieldId);
    if (!input) return;

    const triggerEvent = input.type === 'checkbox' || input.tagName === 'SELECT' ? 'change' : 'blur';
    
    input.addEventListener(triggerEvent, () => {
      const errorMsg = validations[fieldId](input.value, input.checked);
      if (errorMsg) {
        showError(fieldId, errorMsg);
      } else {
        clearError(fieldId);
      }
    });

    // Clear error on keyup so the red outline disappears as they type valid content
    if (triggerEvent === 'blur') {
      input.addEventListener('input', () => {
        const errorMsg = validations[fieldId](input.value, input.checked);
        if (!errorMsg) {
          clearError(fieldId);
        }
      });
    }
  });

  // --- Form Reset Logic ---

  form.addEventListener('reset', () => {
    // Timeout to let browser clear default fields before updating visuals
    setTimeout(() => {
      // Reset color preview display
      colorPreview.style.backgroundColor = '#a855f7';
      colorHex.textContent = '#A855F7';
      
      // Reset experience range text
      expVal.textContent = '2 years';
      
      // Reset bio counter
      bioCount.textContent = '0';
      bioCount.parentElement.classList.remove('warning', 'danger');
      
      // Reset file upload zone
      resetFileSelector();

      // Reset password types back to password
      passwordInput.type = 'password';
      confirmPasswordInput.type = 'password';
      togglePassBtn.innerHTML = eyeIcon;
      toggleConfirmPassBtn.innerHTML = eyeIcon;

      // Clear all field highlights and errors
      document.querySelectorAll('.error').forEach(err => {
        err.textContent = '';
        err.classList.remove('active');
      });
      document.querySelectorAll('input, select, textarea').forEach(input => {
        input.style.borderColor = '';
      });
    }, 50);
  });

  // --- Submit Registration Form ---

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;
    let firstInvalidField = null;

    // Validate all fields
    Object.keys(validations).forEach(fieldId => {
      const input = document.getElementById(fieldId);
      if (!input) return;

      const errorMsg = validations[fieldId](input.value, input.checked);
      if (errorMsg) {
        showError(fieldId, errorMsg);
        isFormValid = false;
        if (!firstInvalidField) {
          firstInvalidField = input;
        }
      } else {
        clearError(fieldId);
      }
    });

    // Check resume file constraints
    if (fileInput.files.length > 0) {
      const file = fileInput.files[0];
      const maxSizeBytes = 5 * 1024 * 1024;
      const allowedMimeTypes = [
        'application/pdf', 
        'application/msword', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      const allowedExtensions = /\.(pdf|doc|docx)$/i;

      if (!allowedMimeTypes.includes(file.type) && !allowedExtensions.test(file.name)) {
        showError('resume', 'Invalid file type. Only PDF, DOC, and DOCX are allowed.');
        isFormValid = false;
      } else if (file.size > maxSizeBytes) {
        showError('resume', 'File is too large. Maximum size is 5MB.');
        isFormValid = false;
      }
    }

    if (!isFormValid) {
      if (firstInvalidField) {
        firstInvalidField.focus();
        firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Form validated successfully - Display glassmorphism popup modal
    successModal.setAttribute('aria-hidden', 'false');
    
    // Trap focus inside modal
    closeModalBtn.focus();
  });

  // Close modal click event listener
  closeModalBtn.addEventListener('click', () => {
    successModal.setAttribute('aria-hidden', 'true');
    form.reset();
  });

  // Close modal when clicking outside the card
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.setAttribute('aria-hidden', 'true');
      form.reset();
    }
  });

  // Close modal on Escape keypress
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModal.getAttribute('aria-hidden') === 'false') {
      successModal.setAttribute('aria-hidden', 'true');
      form.reset();
    }
  });
});

// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
    'use strict'
    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')

    // Loop over them and prevent submission
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            }

            form.classList.add('was-validated')
        }, false)
    })
})()

// ================= SUCCESS ALERT FUNCTIONALITY =================
document.addEventListener('DOMContentLoaded', function() {
    const successAlert = document.querySelector('.success-alert');
    
    if (successAlert) {
        // Auto dismiss after 5 seconds
        setTimeout(() => {
            successAlert.style.animation = 'fadeOut 0.5s ease-out forwards';
            setTimeout(() => {
                successAlert.remove();
            }, 500);
        }, 5000);
        
        // Manual close button functionality
        const closeButton = successAlert.querySelector('.success-close');
        if (closeButton) {
            closeButton.addEventListener('click', () => {
                successAlert.style.animation = 'fadeOut 0.5s ease-out forwards';
                setTimeout(() => {
                    successAlert.remove();
                }, 500);
            });
        }
        
        // Click anywhere on alert to dismiss
        successAlert.addEventListener('click', (e) => {
            if (e.target === successAlert || e.target === successAlert.querySelector('.success-content')) {
                successAlert.style.animation = 'fadeOut 0.5s ease-out forwards';
                setTimeout(() => {
                    successAlert.remove();
                }, 500);
            }
        });
    }
});
// ===============================================================
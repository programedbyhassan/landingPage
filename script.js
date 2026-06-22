document.addEventListener('DOMContentLoaded', () => {
    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- Form Validation and Submission Simulation ---
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Prevent default form submission

            let isValid = true;
            const formGroups = contactForm.querySelectorAll('.form-group');

            // Simple validation for required fields
            formGroups.forEach(group => {
                const input = group.querySelector('input, select, textarea');
                if (input && input.hasAttribute('required') && input.value.trim() === '') {
                    isValid = false;
                    input.style.borderColor = 'red'; // Highlight invalid field
                    // You could add more sophisticated error messages here
                } else if (input) {
                    input.style.borderColor = '#ccc'; // Reset border color
                }
            });

            if (isValid) {
                // In a real application, you would send this data to a server
                // using fetch() or XMLHttpRequest.
                // Example:
                /*
                const formData = new FormData(contactForm);
                fetch('/submit-form-endpoint', {
                    method: 'POST',
                    body: formData
                })
                .then(response => response.json())
                .then(data => {
                    console.log('Success:', data);
                    alert('Thank you for your inquiry! We will be in touch shortly.');
                    contactForm.reset(); // Clear the form
                    // Optionally redirect or show a success message on the page
                })
                .catch((error) => {
                    console.error('Error:', error);
                    alert('There was an error submitting your form. Please try again or call us.');
                });
                */

                // For now, we'll just simulate success
                alert('Thank you for your inquiry! We will be in touch shortly.');
                contactForm.reset(); // Clear the form after simulated submission
                console.log('Form data (simulated submission):', new FormData(contactForm));

            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
});

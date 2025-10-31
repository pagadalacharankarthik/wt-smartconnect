document.addEventListener('DOMContentLoaded', () => {
    // 1. Get DOM elements
    const selectorContainer = document.getElementById('user-type-selector');
    const orgFieldsContainer = document.getElementById('org-fields-container');
    const nameField = document.getElementById('name-field'); 
    const submitButton = document.querySelector('.submit-btn');

    if (!selectorContainer || !orgFieldsContainer || !nameField || !submitButton) return;

    // 2. Function to toggle fields and update UI text
    const toggleFields = (userType) => {
        if (userType === 'org') {
            orgFieldsContainer.classList.remove('hidden');
            nameField.placeholder = "Organization name";
            submitButton.innerHTML = "Create Account";
        } else {
            orgFieldsContainer.classList.add('hidden');
            nameField.placeholder = "Your full name";
            submitButton.innerHTML = "Sign Up";
        }
    };

    // 3. Initial state setup (Ensures form matches default active button)
    const initialActiveButton = selectorContainer.querySelector('.type-btn.active');
    toggleFields(initialActiveButton ? initialActiveButton.dataset.type : 'org');

    // 4. Add click event listener to the type buttons container
    selectorContainer.addEventListener('click', (event) => {
        const clickedButton = event.target;
        
        if (clickedButton.classList.contains('type-btn')) {
            const userType = clickedButton.dataset.type;

            // a. Handle active class switching
            selectorContainer.querySelectorAll('.type-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            clickedButton.classList.add('active');
            
            // b. Handle form field visibility and button text
            toggleFields(userType);

            // c. Optional: Navigation logic (uncomment if you want to redirect Public Users)
            /*
            if (userType === 'public') {
                alert('Public users use a separate sign up flow. Redirecting to login/landing...');
                window.location.href = 'login.html'; // Change to your actual login page
            }
            */
        }
    });
    
    // 5. Form submission (For demonstration)
    document.querySelector('.create-account-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Form submitted successfully! Redirecting to dashboard.');
        // window.location.href = 'dashboard.html'; // Uncomment to redirect to dashboard
    });
});
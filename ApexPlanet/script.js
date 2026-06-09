// ========================================
// JavaScript for Web Development Project
// ========================================

// Wait for the DOM to fully load before executing JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Select the button element using its ID
    const welcomeButton = document.getElementById('welcomeBtn');
    
    // Add click event listener to the button
    welcomeButton.addEventListener('click', function() {
        // Display alert message when button is clicked
        alert('Welcome to my first web development project!');
    });
    
    // Add additional hover effect using JavaScript
    // This enhances the CSS hover effect with a color change
    welcomeButton.addEventListener('mouseenter', function() {
        // Change button text when mouse enters
        this.textContent = 'Click Me Now!';
    });
    
    // Restore original text when mouse leaves
    welcomeButton.addEventListener('mouseleave', function() {
        // Change button text back to original
        this.textContent = 'Click Me!';
    });
    
    // Add a subtle animation effect on click
    welcomeButton.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.95)';
    });
    
    // Restore button size on mouse up
    welcomeButton.addEventListener('mouseup', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    // Log a message to the console (for debugging)
    console.log('JavaScript loaded successfully!');
    console.log('Button is ready for interaction.');
});

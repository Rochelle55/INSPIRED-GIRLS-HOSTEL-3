// Function to handle smooth scrolling or interactions
document.addEventListener('DOMContentLoaded', () => {
    
    // Alert user when clicking download (Optional)
    const downloadBtn = document.getElementById('downloadLink');
    downloadBtn.addEventListener('click', () => {
        console.log("User is downloading the admission form.");
    });

    // Simple scroll effect for Navbar
    window.onscroll = function() {
        const nav = document.getElementById('navbar');
        if (window.pageYOffset > 100) {
            nav.style.backgroundColor = "#500000"; // Darker maroon on scroll
            nav.style.transition = "0.5s";
        } else {
            nav.style.backgroundColor = "#800000";
        }
    };
});
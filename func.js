/**
 * scripts.js
 * Functionality for the sidebar filters.
 */

// Function to toggle the visibility of filter lists
function toggleFilter(headerElement) {
    // Get the filter list element (the next sibling)
    const list = headerElement.nextElementSibling;
    
    // Toggle the 'show' class to control CSS display
    if (list && list.classList.contains('filter-list')) {
        list.classList.toggle('show');
        
        // Update the chevron icon (up/down)
        const icon = headerElement.querySelector('.fas');
        if (icon) {
            if (list.classList.contains('show')) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            } else {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        }
    }
}

// Initial setup to ensure the icons match the initial 'show' state defined in HTML/CSS
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.filter-group h3').forEach(header => {
        const list = header.nextElementSibling;
        const icon = header.querySelector('.fas');

        if (list && list.classList.contains('show') && icon) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else if (icon) {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    });
});
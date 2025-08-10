document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.querySelector('.theme-toggle');
    const html = document.documentElement;
    
    // Check for saved theme preference or use preferred color scheme
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    // Apply the saved theme
    html.setAttribute('data-theme', savedTheme);
    
    // Theme toggle functionality
    themeToggle.addEventListener('click', function() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add animation class for toggle effect
        this.classList.add('animate');
        setTimeout(() => {
            this.classList.remove('animate');
        }, 300);
    });
    
    // Add animation to theme toggle on page load
    setTimeout(() => {
        themeToggle.classList.add('animate');
        setTimeout(() => {
            themeToggle.classList.remove('animate');
        }, 300);
    }, 500);
});
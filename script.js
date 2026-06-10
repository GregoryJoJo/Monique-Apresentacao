document.addEventListener('DOMContentLoaded', () => {
    const splashScreen = document.getElementById('splash-screen');
    
    if (splashScreen) {
        splashScreen.addEventListener('click', () => {
            window.location.href = 'pages/onboarding.html';
        });
        
        setTimeout(() => {
            window.location.href = 'pages/onboarding.html';
        }, 3000);
    }
});
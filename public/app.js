console.log('Acme LaunchPad Frontend Loaded');

// Basic interaction example
document.addEventListener('DOMContentLoaded', () => {
    const cta = document.getElementById('cta-button');
    if (cta) {
        cta.addEventListener('click', () => {
            console.log('CTA Clicked');
            // alert('Sign up coming soon!');
        });
    }
});

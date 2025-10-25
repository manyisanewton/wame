document.addEventListener('DOMContentLoaded', () => {
    const whatsAppButton = document.getElementById('whatsapp-button');

    if (whatsAppButton) {
        // Your phone number (include country code, no '+', spaces, or dashes)
        const phoneNumber = '254799425417';

        // Your pre-filled message (URL encoded)
        const message = encodeURIComponent("Hello Newton! I saw your portfolio and wanted to connect.");

        // Construct the WhatsApp URL
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

        // Set the href attribute of the button
        whatsAppButton.setAttribute('href', whatsappUrl);

        // Function to change the cursor style on the body
        const setCursorVariant = (variant) => {
            if (variant === 'link') {
                document.body.classList.add('link-cursor');
            } else {
                document.body.classList.remove('link-cursor');
            }
        };

        // Event listeners for mouse enter and leave
        whatsAppButton.addEventListener('mouseenter', () => setCursorVariant('link'));
        whatsAppButton.addEventListener('mouseleave', () => setCursorVariant('default'));
    }
});
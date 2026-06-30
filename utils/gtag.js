export const GA_TRACKING_ID = 'G-5163DGPR4D'; // Reemplaza con tu ID de seguimiento

// Función para enviar eventos personalizados
export const event = ({ action, category, label, value }) => {
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value,
        });
    } else {
        console.error('Google Analytics no está inicializado.');
    }
};

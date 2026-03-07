import { useEffect, useState } from 'react';
import { FloatingWhatsApp } from '@carlos8a/react-whatsapp-floating-button';

export default function WhatsAppButton() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div
            className="fixed z-50 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: isVisible ? 1 : 0, pointerEvents: isVisible ? 'auto' : 'none' }}
        >
            <FloatingWhatsApp
                phoneNumber="+919706947440"
                accountName="Dentocare Superspeciality"
                statusMessage="Available Mon–Sat 9am–7pm"
                initialMessageByClient="Hi, I'd like to book a dental appointment"
                tooltipText="Chat with us on WhatsApp"
            />
        </div>
    );
}

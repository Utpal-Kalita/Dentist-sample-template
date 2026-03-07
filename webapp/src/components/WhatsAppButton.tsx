export default function WhatsAppButton() {
    const phoneNumber = "15550001234";
    const message = "Hi, I'd like to book a dental appointment";

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#1da851] hover:scale-110 active:scale-95 transition-all flex items-center justify-center animate-bounce-slow"
            aria-label="Chat on WhatsApp"
        >
            <span className="material-symbols-outlined text-3xl">chat</span>
        </a>
    );
}

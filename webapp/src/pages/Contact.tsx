import { useState } from 'react';
import { servicesData } from '../data/mockData';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        date: '',
        service: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for booking! We will contact you shortly to confirm your appointment.');
        setFormData({ name: '', phone: '', email: '', date: '', service: '', message: '' });
    };

    return (
        <div className="w-full">
            {/* Page Hero */}
            <section className="bg-primary pt-20 pb-24 px-6 md:px-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-white/5 opacity-20" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                <div className="max-w-3xl mx-auto relative z-10">
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Contact Us</h1>
                    <p className="text-lg text-white/80 leading-relaxed">
                        We're here to help you achieve the perfect smile. Reach out to schedule an appointment or ask any questions you may have.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="max-w-7xl mx-auto px-6 md:px-20 py-16 -mt-16 relative z-20">
                <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 lg:p-12 border border-slate-100 dark:border-slate-700 flex flex-col lg:flex-row gap-16">

                    {/* Contact Form */}
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-heading dark:text-slate-100 mb-8">Book an Appointment</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                                    <input required type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:text-white" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phone Number</label>
                                    <input required type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:text-white" placeholder="+1 (555) 000-0000" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                                    <input required type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:text-white" placeholder="john@example.com" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="date" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Preferred Date</label>
                                    <input required type="date" id="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:text-white" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="service" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Select Service</label>
                                <select required id="service" name="service" value={formData.service} onChange={handleChange} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:text-white appearance-none">
                                    <option value="" disabled>Select a treatment...</option>
                                    {servicesData.map(s => (
                                        <option key={s.id} value={s.id}>{s.title}</option>
                                    ))}
                                    <option value="other">General Consultation / Other</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-semibold text-slate-700 dark:text-slate-300">Additional Message</label>
                                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/50 transition-all dark:text-white resize-none" placeholder="Tell us about your dental concerns..."></textarea>
                            </div>

                            <button type="submit" className="w-full bg-accent text-white font-bold text-lg py-4 rounded-xl shadow-xl shadow-accent/20 hover:bg-accent/90 transition-all hover:-translate-y-1">
                                Book Appointment
                            </button>
                        </form>
                    </div>

                    {/* Contact Details Side */}
                    <div className="lg:w-1/3 bg-slate-50 dark:bg-slate-900/50 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 h-fit">
                        <h3 className="text-2xl font-bold text-heading dark:text-slate-100 mb-6">Contact Info</h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                    <span className="material-symbols-outlined">location_on</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Clinic Address</h4>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                        123 Dental Plaza,<br />Health District, Chicago,<br />IL 60601
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                    <span className="material-symbols-outlined">phone_in_talk</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Phone</h4>
                                    <a href="tel:+15550001234" className="text-slate-600 dark:text-slate-400 text-sm hover:text-primary transition-colors block">+1 (555) 000-1234</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                                    <span className="material-symbols-outlined">mail</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">Email</h4>
                                    <a href="mailto:hello@dentocareclinic.com" className="text-slate-600 dark:text-slate-400 text-sm hover:text-primary transition-colors block">hello@dentocareclinic.com</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="size-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                    <span className="material-symbols-outlined">forum</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-slate-100 mb-1">WhatsApp Chat</h4>
                                    <a href="https://wa.me/15550001234" target="_blank" rel="noopener noreferrer" className="text-green-600 text-sm font-semibold hover:underline block">Message us now</a>
                                </div>
                            </div>
                        </div>

                        <hr className="my-8 border-slate-200 dark:border-slate-700" />

                        <h3 className="text-xl font-bold text-heading dark:text-slate-100 mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">schedule</span>
                            Working Hours
                        </h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex justify-between items-center bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                                <span className="font-medium text-slate-700 dark:text-slate-300">Mon - Sat</span>
                                <span className="font-bold text-primary">9:00 AM - 7:00 PM</span>
                            </li>
                            <li className="flex justify-between items-center bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700 opacity-60">
                                <span className="font-medium text-slate-700 dark:text-slate-300">Sunday</span>
                                <span className="font-bold text-red-500">Closed</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Google Maps Embed */}
            <section className="w-full h-96 lg:h-[500px] mt-12 bg-slate-200 dark:bg-slate-800 relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d2970.52945759715!2d-87.62531362325377!3d41.88686687124103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2cac64883fbb%3A0xe213ae4be4ecbc45!2sMillennium%20Park!5e0!3m2!1sen!2sus!4v1709424884278!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinic Location"
                    className="absolute inset-0 grayscale-[20%] contrast-125"
                ></iframe>
            </section>
        </div>
    );
}

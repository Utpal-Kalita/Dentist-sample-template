import { Link } from 'react-router-dom';
import { servicesData, testimonialsData } from '../data/mockData';

export default function Homepage() {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative px-6 lg:px-20 py-4 lg:py-24 overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                    {/* Hero Content */}
                    <div className="flex flex-col gap-4 lg:gap-6 lg:w-1/2 z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider w-max">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            Top-Rated Dental Clinic
                        </div>

                        <h1 className="text-heading dark:text-slate-100 text-4xl lg:text-7xl font-black leading-tight tracking-tight">
                            Expert Dental Care for a <span className="text-primary">Brighter Smile</span>
                        </h1>

                        <p className="text-slate-600 dark:text-slate-400 text-base lg:text-xl max-w-xl leading-relaxed">
                            Experience world-class dental treatments at Tiniali Dental Clinic. We combine state-of-the-art technology with compassionate patient care.
                        </p>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-2 lg:mt-4">
                            <Link to="/contact" className="flex w-full sm:w-auto min-w-[180px] items-center justify-center rounded-lg h-12 lg:h-14 px-8 bg-accent text-white text-base font-bold shadow-xl shadow-accent/30 hover:bg-accent/90 transition-all">
                                Book Appointment
                            </Link>
                            <Link to="/services" className="flex w-full sm:w-auto min-w-[180px] items-center justify-center rounded-lg h-12 lg:h-14 px-8 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-base font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                                View Services
                            </Link>
                        </div>
                    </div>

                    {/* Hero Image & Trust Bar */}
                    <div className="lg:w-1/2 relative mt-10 lg:mt-0">
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>

                        <div className="relative rounded-2xl overflow-hidden shadow-2xl transform lg:rotate-2">
                            <img
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
                                alt="Modern dental surgery room"
                                className="w-full h-[400px] lg:h-[500px] object-cover"
                            />
                        </div>

                        {/* Trust Badges */}
                        <div className="absolute -bottom-6 left-4 right-4 lg:-left-6 lg:right-auto bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl flex flex-col sm:flex-row gap-4 border border-slate-100 dark:border-slate-700 animate-bounce-slow">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-green-500">check_circle</span>
                                <span className="text-sm font-bold text-slate-900 dark:text-white">10+ Years Exp</span>
                            </div>
                            <div className="hidden sm:block w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-green-500">check_circle</span>
                                <span className="text-sm font-bold text-slate-900 dark:text-white">5000+ Happy Patients</span>
                            </div>
                            <div className="hidden sm:block w-px h-8 bg-slate-200 dark:bg-slate-700"></div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-green-500">check_circle</span>
                                <span className="text-sm font-bold text-slate-900 dark:text-white">Advanced Equipment</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Preview Section */}
            <section className="bg-slate-50 dark:bg-slate-900/50 py-24 px-6 lg:px-20 mt-12 lg:mt-0">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
                        <div className="flex flex-col gap-3">
                            <h2 className="text-heading dark:text-slate-100 text-3xl lg:text-4xl font-bold tracking-tight">Our Specialty Services</h2>
                            <p className="text-slate-600 dark:text-slate-400 max-w-lg">Providing comprehensive dental solutions tailored to your unique needs using the latest medical innovations.</p>
                        </div>
                        <Link to="/services" className="text-primary font-bold flex items-center gap-1 hover:underline">
                            View all services <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {servicesData.slice(0, 3).map((service) => (
                            <div key={service.id} className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all group">
                                <div className="size-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                                </div>
                                <h3 className="text-heading dark:text-white text-xl font-bold mb-3">{service.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">{service.description}</p>
                                <Link to="/services" className="text-primary font-semibold text-sm inline-flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                                    Learn more <span className="material-symbols-outlined text-base">east</span>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="bg-primary py-24 px-6 lg:px-20 text-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">Patient Testimonials</h2>
                        <p className="text-white/70 max-w-2xl mx-auto text-lg">See why thousands of patients trust Tiniali Dental Clinic for their family's dental health and beautiful smiles.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonialsData.map((testimonial, idx) => (
                            <div key={idx} className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 flex flex-col justify-between">
                                <div>
                                    <div className="flex text-accent mb-6">
                                        {[...Array(Math.floor(testimonial.rating))].map((_, i) => (
                                            <span key={i} className="material-symbols-outlined fill-current">star</span>
                                        ))}
                                        {testimonial.rating % 1 !== 0 && (
                                            <span className="material-symbols-outlined fill-current">star_half</span>
                                        )}
                                    </div>
                                    <p className="text-lg italic leading-relaxed mb-8 text-white/90">"{testimonial.text}"</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <img src={testimonial.image} alt={testimonial.name} className="size-12 rounded-full object-cover border-2 border-white/20" />
                                    <div>
                                        <p className="font-bold">{testimonial.name}</p>
                                        <p className="text-sm opacity-60">Verified Patient</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

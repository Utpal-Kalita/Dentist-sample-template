import { Link } from 'react-router-dom';
import { servicesData } from '../data/mockData';

export default function Services() {
    return (
        <div className="w-full">
            {/* Page Hero Section */}
            <section className="bg-slate-50 dark:bg-primary/10 py-16 px-6 md:px-20">
                <div className="max-w-5xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-heading dark:text-slate-100 mb-6 tracking-tight">World-Class Dental Care</h1>
                    <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        Experience the gold standard in dental treatments with our superspeciality team. From preventive care to advanced surgery, we ensure a painless journey to your perfect smile.
                    </p>
                </div>
            </section>

            {/* Services Grid Section */}
            <section className="py-16 px-6 md:px-20 max-w-7xl mx-auto">
                <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-heading dark:text-slate-100 tracking-tight">Specialized Treatments</h2>
                        <div className="h-1 w-20 bg-primary mt-4 rounded-full"></div>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">{servicesData.length} Services Available</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesData.map((service) => (
                        <div key={service.id} className="bg-white dark:bg-slate-800 p-8 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full">
                            <div className="size-16 bg-slate-50 dark:bg-slate-700 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors text-primary border border-slate-100 dark:border-slate-600">
                                <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                            </div>
                            <h3 className="text-xl font-bold text-heading dark:text-slate-100 mb-3">{service.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 flex-1">{service.description}</p>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{service.priceRange}</span>
                                <Link to="/contact" className="text-primary font-bold inline-flex items-center gap-2 hover:gap-3 transition-all">
                                    Book <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="bg-primary text-white py-20 px-6 md:px-20 overflow-hidden relative mt-12">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 space-y-8 z-10">
                        <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">Why Patients Choose Tiniali Dental Clinic</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="flex items-start gap-4">
                                <span className="material-symbols-outlined text-accent text-3xl">verified_user</span>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Expert Doctors</h4>
                                    <p className="text-white/70 text-sm leading-relaxed">Highly qualified dental specialists with years of clinical experience.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="material-symbols-outlined text-accent text-3xl">biotech</span>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Modern Equipment</h4>
                                    <p className="text-white/70 text-sm leading-relaxed">Advanced 3D imaging and laser treatment technology for precision.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="material-symbols-outlined text-accent text-3xl">patient_list</span>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Painless Procedures</h4>
                                    <p className="text-white/70 text-sm leading-relaxed">Patient-first sedation techniques for a stress-free dental visit.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="material-symbols-outlined text-accent text-3xl">schedule</span>
                                <div>
                                    <h4 className="font-bold text-lg mb-1">Flexible Hours</h4>
                                    <p className="text-white/70 text-sm leading-relaxed">Emergency services and weekend appointments for your convenience.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 relative w-full mt-10 lg:mt-0">
                        <div className="relative w-full aspect-square max-w-md mx-auto">
                            <div className="absolute inset-0 bg-white/5 rounded-full blur-3xl"></div>
                            <img
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
                                alt="Modern dental clinic interior"
                                className="w-full h-full object-cover rounded-2xl shadow-2xl relative z-10 border border-white/10"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-6 md:px-20">
                <div className="max-w-5xl mx-auto rounded-3xl bg-slate-50 dark:bg-slate-800/50 p-12 lg:p-20 text-center flex flex-col items-center gap-8 border border-slate-100 dark:border-slate-700">
                    <h2 className="text-heading dark:text-white text-4xl lg:text-5xl font-black tracking-tight">Ready to Transform Your Smile?</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl leading-relaxed">
                        Schedule a consultation with our specialist today and take the first step towards better oral health.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/contact" className="bg-accent text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-accent/90 shadow-xl shadow-accent/20 transition-all">
                            Book Online Now
                        </Link>
                        <a href="tel:+15551234567" className="bg-primary text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined">call</span> Call +1 (555) 123-4567
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

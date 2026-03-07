import { Link } from 'react-router-dom';
import { teamData } from '../data/mockData';

export default function About() {
    return (
        <div className="w-full flex flex-col items-center">
            {/* Hero Section */}
            <div className="w-full max-w-7xl px-4 md:px-10 py-8 lg:mt-6">
                <div
                    className="relative flex flex-col justify-end overflow-hidden rounded-3xl min-h-[320px] shadow-lg group"
                    style={{
                        backgroundImage: 'linear-gradient(to top, rgba(17, 61, 105, 0.8) 0%, rgba(0, 0, 0, 0) 60%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDEFRFQvopajiD5NobA7hdQ-1vS1o9ZPeSvAl5gNTfP9Q5l6VlAXdOALykSkWp-iZYtX_vhjJgU9UXZWZQW_XCVUO0i-wGL4cvE8FchlGOhpM7iFDf9ze9kmKOoSfH1MkAjbuAqHZOIYfsq-E-WSSGWLOhoJJGhsFImxdKBaqfYsA-QaGt2NSmzqndM8lXEFDLA88aLsRZ6bMV_SuwVUUMNPzbDNHYbiQYy4AzoCMfPH_7ux_Ra6dTyq8QGAuQap9y-mz2VoeI8UXE")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                >
                    <div className="p-8 md:p-12 relative z-10">
                        <h1 className="text-white text-4xl md:text-5xl font-black leading-tight mb-2 tracking-tight">About Dentocare</h1>
                        <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl">Redefining smiles through superspeciality excellence and compassionate care.</p>
                    </div>
                </div>
            </div>

            {/* Mission & Vision */}
            <section className="w-full max-w-7xl px-4 md:px-10 py-12 lg:py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">Our Mission</div>
                        <h2 className="text-primary dark:text-slate-100 text-4xl font-black leading-tight tracking-tight">Your Smile, Our Priority</h2>
                        <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                            At Dentocare Superspeciality Dental Clinic, we are dedicated to redefining oral healthcare. Our mission is to provide comprehensive, high-quality dental services in a comfortable and professional environment.
                        </p>
                        <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
                            We believe every patient deserves a healthy, beautiful smile built on a foundation of trust and clinical excellence. Using cutting-edge technology and evidence-based practices, we ensure the best possible outcomes for every treatment.
                        </p>

                        <div className="grid grid-cols-2 gap-6 pt-4">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">verified</span>
                                <span className="font-bold text-slate-800 dark:text-slate-200">Certified Experts</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg">biotech</span>
                                <span className="font-bold text-slate-800 dark:text-slate-200">Advanced Tech</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <h3 className="text-2xl font-bold text-primary dark:text-white mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined">history_edu</span>
                            Our Journey
                        </h3>
                        <div className="space-y-8 border-l-2 border-primary/20 ml-3 pl-8 relative">
                            <div className="relative">
                                <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20"></div>
                                <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Established in 2010</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Founded as a small family practice with a big vision for dental excellence.</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                                <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Superspeciality Status</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Expanded to include specialized departments for orthodontics and oral surgery in 2015.</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                                <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">Digital Dentistry Era</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">Fully integrated 3D imaging and laser dentistry into our standard of care by 2022.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Professional Team Section */}
            <section className="w-full bg-slate-50 dark:bg-slate-900/40 py-20 lg:py-24">
                <div className="max-w-7xl mx-auto px-4 md:px-10">
                    <div className="text-center mb-16">
                        <h2 className="text-primary dark:text-slate-100 text-4xl font-black mb-4 tracking-tight">Meet Our Specialists</h2>
                        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">Our team of highly qualified dental surgeons and specialists are here to provide the expert care you deserve.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {teamData.map((member, idx) => (
                            <div key={idx} className="flex flex-col items-center bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-100 dark:border-slate-700 transition-all hover:shadow-xl hover:-translate-y-2">
                                <div className="w-48 h-48 rounded-full overflow-hidden mb-6 border-4 border-white dark:border-slate-700 shadow-md">
                                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-xl font-bold text-heading dark:text-slate-100">{member.name}</h3>
                                <p className="text-accent font-semibold mb-1">{member.role}</p>
                                <code className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded text-slate-600 dark:text-slate-300 font-bold mb-4">{member.qualifications} | {member.experience}</code>
                                <p className="text-slate-600 dark:text-slate-400 text-center text-sm mb-6 leading-relaxed flex-1">{member.bio}</p>

                                <div className="flex gap-4">
                                    <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">share</span></button>
                                    <button className="text-slate-400 hover:text-primary transition-colors"><span className="material-symbols-outlined">mail</span></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Small Gallery Strip */}
            <section className="w-full bg-white dark:bg-background-dark overflow-hidden flex h-48 lg:h-64">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex-1 overflow-hidden relative group">
                        <img
                            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
                            alt="Clinic gallery strip"
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-4xl">add</span>
                        </div>
                    </div>
                ))}
            </section>

            {/* CTA Section */}
            <section className="w-full max-w-5xl my-20 px-4 md:px-10">
                <div className="bg-primary rounded-3xl p-8 lg:p-14 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left shadow-2xl relative overflow-hidden">
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>

                    <div className="z-10 bg-transparent">
                        <h2 className="text-white text-3xl lg:text-4xl font-bold mb-4 tracking-tight">Ready for a healthier smile?</h2>
                        <p className="text-white/80 text-lg">Schedule your consultation with our specialists today.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 z-10">
                        <Link to="/contact" className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-colors shadow-lg">
                            Book Now
                        </Link>
                        <Link to="/contact" className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

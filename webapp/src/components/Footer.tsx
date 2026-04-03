import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-400 py-16 px-6 lg:px-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                <div className="space-y-6">
                    <div className="flex items-center gap-2 text-white">
                        <span className="material-symbols-outlined text-3xl text-primary">dentistry</span>
                        <h2 className="text-xl font-bold">Sample Dental Clinic</h2>
                    </div>
                    <p className="text-sm leading-relaxed">
                        Aesthetic specialist: Braces, Invisalign, Veneers & Crowns<br />
                        RCT, Implants & all Dental Treatments
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="size-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
                            <span className="material-symbols-outlined text-white text-[20px]">link</span>
                        </a>
                        <a href="#" className="size-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors">
                            <span className="material-symbols-outlined text-white text-[20px]">camera_alt</span>
                        </a>
                    </div>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-6">Quick Links</h3>
                    <ul className="space-y-4 text-sm">
                        <li><Link to="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
                        <li><Link to="/about" className="hover:text-primary transition-colors">Team & Mission</Link></li>
                        <li><Link to="/gallery" className="hover:text-primary transition-colors">Patient Gallery</Link></li>
                        <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-6">Clinic Hours</h3>
                    <ul className="space-y-4 text-sm">
                        <li className="flex justify-between"><span>Mon, Tue, Wed</span> <span className="text-white">9:00 AM - 7:00 PM</span></li>
                        <li className="flex justify-between"><span>Thursday</span> <span className="text-white">Closed</span></li>
                        <li className="flex justify-between"><span>Fri, Sat, Sun</span> <span className="text-white">9:00 AM - 7:00 PM</span></li>
                        <li className="pt-4 text-primary font-bold">Emergency Care Available</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-6">Location</h3>
                    <div className="space-y-4 text-sm">
                        <p className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-primary">location_on</span>
                            123 Wellness Avenue, Suite 200,<br />Springfield, ST 12345
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary">phone_in_talk</span>
                            +1 (555) 123-4567
                        </p>
                        <p className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary">mail</span>
                            hello@sampledentalclinic.com
                        </p>
                        
                        <div className="mt-6">
                            <div className="w-full h-32 rounded-lg overflow-hidden border border-slate-700 mb-3">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3564.380268163814!2d92.82818517547464!3d26.700296076774407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3744ebc8fd314411%3A0x28a60e3c5515613b!2sTezpur%20University!5e0!3m2!1sen!2sin!4v1775221223073!5m2!1sen!2sin" 
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 0 }} 
                                    allowFullScreen={false} 
                                    loading="lazy" 
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                            <a 
                                href="https://www.google.com/maps/dir//Tezpur+University" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="flex items-center justify-center gap-2 w-full py-2 bg-slate-800 hover:bg-primary transition-colors rounded-lg text-white font-bold text-sm shadow-sm"
                            >
                                <span className="material-symbols-outlined text-[18px]">directions</span>
                                Get Directions
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-800/50 text-center text-xs opacity-60">
                <p>© {new Date().getFullYear()} Sample Dental Clinic. All rights reserved. | Privacy Policy | Terms of Service</p>
            </div>
        </footer>
    );
}

import { useState } from 'react';
import { galleryImages } from '../data/mockData';

export default function Gallery() {
    const [filter, setFilter] = useState('All Photos');
    const [lightboxImg, setLightboxImg] = useState<string | null>(null);

    const categories = ['All Photos', 'Clinic Interior', 'Before & After', 'Team', 'Events'];

    const filteredImages = filter === 'All Photos'
        ? galleryImages
        : galleryImages.filter(img => img.category === filter);

    return (
        <div className="w-full">
            <main className="flex flex-col flex-1 max-w-7xl mx-auto w-full px-6 py-12 lg:py-20">
                {/* Hero/Title Section */}
                <div className="flex flex-col gap-4 mb-12 text-center lg:text-left">
                    <h1 className="text-primary dark:text-slate-100 text-4xl lg:text-5xl font-black leading-tight tracking-tight">
                        Our Clinic Gallery
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-lg max-w-2xl lg:mb-4">
                        Experience the state-of-the-art facilities and heartwarming smiles at Dentocare Superspeciality Dental Clinic.
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="mb-10 overflow-x-auto pb-2">
                    <div className="flex border-b border-slate-200 dark:border-slate-800 gap-8 min-w-max">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`flex flex-col items-center justify-center border-b-[3px] pb-3 transition-colors ${filter === cat
                                        ? 'border-primary text-primary font-bold'
                                        : 'border-transparent text-slate-500 hover:text-primary font-medium'
                                    }`}
                            >
                                <span className="text-sm tracking-wide">{cat}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Gallery Grid */}
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                    {filteredImages.map((img) => (
                        <div
                            key={img.id}
                            className="group relative overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 break-inside-avoid cursor-pointer transform hover:-translate-y-1 transition-all shadow-sm hover:shadow-xl"
                            onClick={() => setLightboxImg(img.url)}
                        >
                            <img
                                src={img.url}
                                alt={img.alt}
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <div>
                                    <p className="text-white font-bold text-lg leading-tight">{img.alt}</p>
                                    <p className="text-white/70 text-sm mt-1">{img.category}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            {/* Lightbox Modal */}
            {lightboxImg && (
                <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 lg:p-10" onClick={() => setLightboxImg(null)}>
                    <button
                        className="absolute top-6 right-6 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
                        onClick={() => setLightboxImg(null)}
                    >
                        <span className="material-symbols-outlined text-3xl block">close</span>
                    </button>

                    <img
                        src={lightboxImg}
                        alt="Enlarged view"
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );
}

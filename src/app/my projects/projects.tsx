'use client';

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';

const Projects: React.FC = () => {
    const [emblaRef] = useEmblaCarousel({ loop: true });

    // Sample project data - replace with your actual projects
    const projects = [
        {
            id: 1,
            title: "Project One",
            description: "A fantasy novel about magical realms",
            image: "/projects/project1.jpg"
        },
        {
            id: 2,
            title: "Project Two",
            description: "An epic tale of adventure",
            image: "/projects/project2.jpg"
        },
        {
            id: 3,
            title: "Project Three",
            description: "A mystical journey through time",
            image: "/projects/project3.jpg"
        }
    ];

    return (
        <div className="min-h-screen bg-stone-50 py-20 px-6">
            <h1 className="text-5xl md:text-6xl font-bold text-center mb-12 text-purple-800 font-(family-name:--font-playfair)">
                My Projects
            </h1>

            <div className="max-w-5xl mx-auto">
                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex gap-6">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0"
                            >
                                <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                                    <div className="aspect-video bg-gradient-to-br from-purple-200 to-rose-200 flex items-center justify-center">
                                        <span className="text-purple-800 text-xl">Image</span>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-2xl font-bold text-purple-800 mb-2 font-(family-name:--font-playfair)">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-700">
                                            {project.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Projects;
'use client';

import React, { useEffect, useRef } from 'react';
import Glide from '@glidejs/glide';
import '@glidejs/glide/dist/css/glide.core.min.css';
import '@glidejs/glide/dist/css/glide.theme.min.css';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
}

const ProjectsCarousel: React.FC = () => {
  const glideRef = useRef<HTMLDivElement>(null);
  const glideInstance = useRef<Glide | null>(null);

  // Sample project data - replace with your actual projects
  const projects: Project[] = [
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
    },
    {
      id: 4,
      title: "Project Four",
      description: "An exploration of distant worlds",
      image: "/projects/project4.jpg"
    },
    {
      id: 5,
      title: "Project Five",
      description: "A story of courage and discovery",
      image: "/projects/project5.jpg"
    }
  ];

  const [activeIndex, setActiveIndex] = React.useState(0);

  useEffect(() => {
    if (glideRef.current && !glideInstance.current) {
      glideInstance.current = new Glide(glideRef.current, {
        type: 'carousel',
        startAt: 0,
        perView: 1,
        // gap: 40,
        // autoplay: false,
        hoverpause: true,
        animationDuration: 600,
      });

      glideInstance.current.on('run', () => {
        setActiveIndex(glideInstance.current?.index ?? 0);
      });

      glideInstance.current.mount();
      setActiveIndex(0);
    }

    return () => {
      if (glideInstance.current) {
        glideInstance.current.destroy();
        glideInstance.current = null;
      }
    };
  }, []);

  const activeProject = projects[activeIndex];

  return (
    <div className="min-h-screen bg-stone-100 py-20 px-6">
      <h1 className="text-5xl md:text-6xl font-bold text-center mb-16 text-purple-800 font-serif">
        My Projects
      </h1>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 items-center">
          {/* Left Side - Carousel Card */}
          <div className="relative max-w-md mx-auto lg:mx-0">
            <div className="glide" ref={glideRef}>
              <div className="glide__track" data-glide-el="track">
                <ul className="glide__slides">
                  {projects.map((project) => (
                    <li key={project.id} className="glide__slide">
                      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300">
                        <div className="aspect-[3/4] bg-gradient-to-br from-purple-200 via-rose-200 to-purple-300 flex items-center justify-center p-6">
                          <div className="text-center">
                            <div className="w-24 h-24 mx-auto mb-4 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                              <span className="text-4xl">📚</span>
                            </div>
                            <h3 className="text-2xl font-bold text-purple-900 font-serif">
                              {project.title}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Navigation Arrows */}
              <div className="glide__arrows" data-glide-el="controls">
                <button
                  className="glide__arrow glide__arrow--left absolute -left-6 top-1/2 -translate-y-1/2 bg-purple-600 hover:bg-purple-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 z-10"
                  data-glide-dir="<"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  className="glide__arrow glide__arrow--right absolute -right-6 top-1/2 -translate-y-1/2 bg-purple-600 hover:bg-purple-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 z-10"
                  data-glide-dir=">"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Bullets Below Card */}
            <div className="glide__bullets flex justify-center gap-3 mt-8" data-glide-el="controls[nav]">
              {projects.map((_, index) => (
                <button
                  key={index}
                  className="glide__bullet w-3 h-3 rounded-full bg-purple-300 hover:bg-purple-500 transition-all duration-300 data-[glide-active]:bg-purple-800 data-[glide-active]:w-8"
                  data-glide-dir={`=${index}`}
                />
              ))}
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="lg:pl-12">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">
                  Project {activeIndex + 1} of {projects.length}
                </span>
              </div>

              <h2 className="text-5xl md:text-6xl font-bold text-purple-900 font-serif leading-tight">
                {activeProject.title}
              </h2>

              <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-rose-500"></div>

              <p className="text-xl text-gray-700 leading-relaxed">
                {activeProject.description}
              </p>

              <div className="pt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-200 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-purple-700 text-xs">✓</span>
                  </div>
                  <p className="text-gray-600">
                    Explore the creative journey and inspiration behind this project
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-200 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-purple-700 text-xs">✓</span>
                  </div>
                  <p className="text-gray-600">
                    Discover the themes and storytelling elements that make it unique
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple-200 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-purple-700 text-xs">✓</span>
                  </div>
                  <p className="text-gray-600">
                    Learn about the development process and key milestones
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <button className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  View Project Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsCarousel;

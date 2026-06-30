import { useRef, useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Head from 'next/head';
import * as THREE from 'three';
import ProjectsSection from '../components/ProjectsSection';
import TetrisMini from '../components/TetrisMini';

const HeroSection = ({ onTetrisClick }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const container = containerRef.current; // Store ref in variable for cleanup

        // Three.js setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Create geometries
        const geometries = [];
        const materials = [];
        const meshes = [];

        // Create floating game icons instead of tetrahedrons
        for (let i = 0; i < 20; i++) {
            const geometry = new THREE.PlaneGeometry(1, 1);
            const material = new THREE.MeshPhongMaterial({
                color: new THREE.Color(0x3B82F6), // Blue color
                transparent: true,
                opacity: 0.2,
                side: THREE.DoubleSide,
            });
            const mesh = new THREE.Mesh(geometry, material);

            mesh.position.set(
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 5
            );
            mesh.rotation.set(
                Math.random() * Math.PI,
                Math.random() * Math.PI,
                Math.random() * Math.PI
            );

            geometries.push(geometry);
            materials.push(material);
            meshes.push(mesh);
            scene.add(mesh);
        }

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        const pointLight = new THREE.PointLight(0xffffff, 1);
        pointLight.position.set(5, 5, 5);
        scene.add(pointLight);

        camera.position.z = 5;

        // Animation
        const animate = () => {
            requestAnimationFrame(animate);

            meshes.forEach((mesh, index) => {
                mesh.rotation.x += 0.001 * (index % 3 + 1);
                mesh.rotation.y += 0.002 * (index % 2 + 1);
                mesh.position.y += Math.sin(Date.now() * 0.001 + index) * 0.001;
            });

            renderer.render(scene, camera);
        };

        animate();

        // Handle resize
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            container?.removeChild(renderer.domElement);
            geometries.forEach(geometry => geometry.dispose());
            materials.forEach(material => material.dispose());
        };
    }, []);

    return (
        <div id="hero" className="relative min-h-screen">
            {/* Three.js Canvas */}
            <div
                ref={containerRef}
                className="absolute inset-0 z-0"
            />

            {/* Hero Content */}
            <div className="relative z-10 min-h-screen flex items-center">
                <div className="container mx-auto px-4 py-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left Column - Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-left"
                        >
                            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                                Juan Sebastián
                                <span className="block text-blue-500">Colina</span>
                            </h1>
                            
                            <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
                                Senior Unity & Mobile Developer
                            </h2>

                            <p className="text-lg text-gray-400 mb-8 max-w-xl">
                                Senior Unity Developer with 6+ years of experience building, maintaining, and optimizing mobile games and interactive applications. Specialized in gameplay systems, scalable architecture, UI implementation, and SDK integration for production titles with 20M+ downloads. Also shipping production iOS apps with Swift and SwiftUI.
                            </p>

                            <div className="flex flex-wrap gap-4 mb-8">
                                <a
                                    href="#projects"
                                    className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                                >
                                    <FaDownload /> View Projects
                                </a>
                                <a
                                    href="#contact"
                                    className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors flex items-center gap-2"
                                >
                                    <FaEnvelope /> Contact Me
                                </a>
                            </div>

                            {/* Social Links */}
                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/JuanseColina"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    <FaGithub size={24} />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/juan-sebastian-colina-79b890204/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    <FaLinkedin size={24} />
                                </a>
                            </div>
                        </motion.div>

                        {/* Right Column - Profile Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="relative w-full aspect-square max-w-md mx-auto">
                                <div className="absolute inset-0 bg-blue-500 rounded-2xl transform rotate-3"></div>
                                <div className="relative rounded-2xl overflow-hidden">
                                    <img
                                        src="/profile.JPEG"
                                        alt="Juan Sebastián Colina"
                                        width={500}
                                        height={500}
                                        className="w-full h-auto object-cover"
                                        loading="eager"
                                    />
                                </div>
                            </div>
                            
                            {/* Hidden Tetris Button - Easter Egg - Below the image */}
                            <motion.button
                                onClick={onTetrisClick}
                                className="mt-4 w-10 h-10 bg-gray-800/60 hover:bg-blue-600/80 rounded-full flex items-center justify-center text-white text-sm mx-auto group backdrop-blur-sm border border-gray-600/50 hover:border-blue-400/50 transition-all duration-300"
                                whileHover={{ scale: 1.1, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                title="🎮 Mini Game - Click to play!"
                            >
                                <span className="group-hover:animate-bounce">🎮</span>
                            </motion.button>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                    <motion.div
                        animate={{
                            y: [0, 12, 0],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatType: "loop",
                        }}
                        className="w-1 h-2 bg-white rounded-full mt-2"
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default function Home() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState(null);
    const [showTetris, setShowTetris] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus(null);

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const result = await res.json();
            if (result.success) {
                setFormData({ name: '', email: '', message: '' });
                setStatus('success');
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Error sending form:', error);
            setStatus('error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>Juan Sebastián Colina - Senior Unity & Mobile Developer</title>
                <meta name="description" content="Senior Unity Developer with 6+ years of experience in mobile games, gameplay systems, and iOS development. Production apps and games with 20M+ downloads." />
            </Head>
            <Navbar />
            <main>
                <HeroSection onTetrisClick={() => setShowTetris(true)} />
                <ProjectsSection />
                
                {/* About Section */}
                <section id="about" className="py-20 px-4 bg-gray-900">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-4xl font-bold text-white mb-8">About Me</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                                <div className="text-left">
                                    <p className="text-gray-300 text-lg mb-6">
                                        I&apos;m a Senior Unity Developer with 6+ years of experience building mobile games and interactive applications. I design gameplay systems, scalable architectures, and production-ready features — from combat and turn-based mechanics to UI, monetization, and live game operations.
                                    </p>
                                    <p className="text-gray-300 text-lg mb-6">
                                        I&apos;ve contributed to mobile games with over 20M downloads at Roshka Studios, and I also develop production iOS applications with Swift and SwiftUI — including secure banking apps and solo-published trivia games on the App Store. I care about performance, clean architecture, and shipping software that holds up in real production environments.
                                    </p>
                                    <div className="grid grid-cols-2 gap-4 mt-8">
                                        <div className="bg-gray-800 p-4 rounded-lg">
                                            <h3 className="text-blue-400 font-bold text-2xl">20M+</h3>
                                            <p className="text-gray-300">Total Downloads</p>
                                        </div>
                                        <div className="bg-gray-800 p-4 rounded-lg">
                                            <h3 className="text-blue-400 font-bold text-2xl">6+</h3>
                                            <p className="text-gray-300">Years of Experience</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="relative">
                                    <div className="bg-blue-500 rounded-2xl p-6 transform rotate-3">
                                        <h3 className="text-white font-bold text-xl mb-4">Skills</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {['Unity 2D/3D', 'Gameplay Systems', 'C# / SOLID', 'Swift / SwiftUI', 'Mobile Performance', 'Ads & IAP', 'Firebase', 'MVVM', 'UI/UX', 'SDK Integration'].map((skill) => (
                                                <span key={skill} className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Technology Logos Section */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="mt-16"
                            >
                                <h3 className="text-2xl font-bold text-white mb-8 text-center">Technologies & Tools</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                    {[
                                        { name: 'Unity', icon: '/icons/tech/unity.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'C#', icon: '/icons/tech/csharp.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'Blender', icon: '/icons/tech/blender.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'Rider', icon: '/icons/tech/rider.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'Xcode', icon: '/icons/tech/xcode.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'Swift', icon: '/icons/tech/swift.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'Figma', icon: '/icons/tech/figma.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'Godot', icon: '/icons/tech/godot.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'CocosCreator', icon: '/icons/tech/cocos.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'Notion', icon: '/icons/tech/notion.png', color: 'from-blue-500 to-blue-600' },
                                        { name: 'Jira', icon: '/icons/tech/jira.png', color: 'from-blue-500 to-blue-600' }
                                    ].map((tech) => (
                                        <div
                                            key={tech.name}
                                            className="group bg-gray-800 rounded-xl p-6 text-center hover:bg-gray-700 transition-all duration-300 hover:scale-105 cursor-pointer"
                                        >
                                            <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${tech.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                                <Image
                                                    src={tech.icon}
                                                    alt={tech.name}
                                                    width={48}
                                                    height={48}
                                                    className="w-12 h-12 object-contain"
                                                />
                                            </div>
                                            <h4 className="text-white font-semibold text-lg group-hover:text-blue-400 transition-colors duration-300">
                                                {tech.name}
                                            </h4>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-20 px-4 bg-gray-950">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-center mb-12"
                        >
                            <h2 className="text-4xl font-bold text-white mb-4">Let's Work Together</h2>
                            <p className="text-gray-400 text-lg">
                                Have a game idea or looking for a Unity developer? I'd love to hear from you!
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* Contact Form */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-white font-medium mb-2">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-white font-medium mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-white font-medium mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                                    >
                                        {isLoading ? 'Sending...' : 'Send Message'}
                                    </button>
                                    {status === 'success' && (
                                        <p className="text-green-400 text-center">Message sent successfully!</p>
                                    )}
                                    {status === 'error' && (
                                        <p className="text-red-400 text-center">Error sending message. Please try again.</p>
                                    )}
                                </form>
                            </motion.div>

                            {/* Contact Info */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="space-y-8"
                            >
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
                                    <p className="text-gray-300 mb-6">
                                        I'm always excited to discuss new projects and opportunities. 
                                        Whether you need a Unity developer for your team or want to collaborate 
                                        on an exciting game project, let's connect!
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <a
                                        href="mailto:juansecolina21@gmail.com"
                                        className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                                    >
                                        <FaEnvelope className="text-blue-400" size={20} />
                                        <div>
                                            <p className="text-white font-medium">Email</p>
                                            <p className="text-gray-300">juansecolina21@gmail.com</p>
                                        </div>
                                    </a>
                                    
                                    <a
                                        href="https://www.linkedin.com/in/juan-sebastian-colina-79b890204/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                                    >
                                        <FaLinkedin className="text-blue-400" size={20} />
                                        <div>
                                            <p className="text-white font-medium">LinkedIn</p>
                                            <p className="text-gray-300">Connect with me</p>
                                        </div>
                                    </a>

                                    <a
                                        href="https://github.com/JuanseColina"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                                    >
                                        <FaGithub className="text-blue-400" size={20} />
                                        <div>
                                            <p className="text-white font-medium">GitHub</p>
                                            <p className="text-gray-300">Check out my code</p>
                                        </div>
                                    </a>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <Footer />
            </main>

            {/* Tetris Mini Game */}
            <TetrisMini 
                isVisible={showTetris} 
                onClose={() => setShowTetris(false)} 
            />
        </>
    );
}

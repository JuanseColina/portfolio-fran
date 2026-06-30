import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        {
            icon: <FaGithub />,
            href: 'https://github.com/JuanseColina',
            label: 'GitHub'
        },
        {
            icon: <FaLinkedin />,
            href: 'https://www.linkedin.com/in/juan-sebastian-colina-79b890204/',
            label: 'LinkedIn'
        }
    ];

    return (
        <footer className="bg-gray-900 border-t border-purple-500/30">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex space-x-6 mb-8"
                    >
                        {socialLinks.map((link) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="text-gray-400 hover:text-white text-2xl transition-colors"
                                aria-label={link.label}
                            >
                                {link.icon}
                            </motion.a>
                        ))}
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-gray-400 text-sm text-center"
                    >
                        © {currentYear} Juan Sebastian Colina. All rights reserved.
                    </motion.p>
                </div>
            </div>
        </footer>
    );
}

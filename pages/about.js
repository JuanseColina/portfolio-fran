import Navbar from '../components/Navbar';
import Footer from '../components/Footer';


export default function About() {
    return (
        <div>
            <Navbar />
            <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">About Me</h1>
                <p className="text-lg text-gray-600 max-w-2xl text-center mb-6">
                    Senior Unity Developer with 6+ years of experience building mobile games and interactive applications.
                    Specialized in gameplay systems, scalable architecture, performance optimization, and production-ready features.
                </p>
                <p className="text-lg text-gray-600 max-w-2xl text-center">
                    I also develop production iOS applications with Swift and SwiftUI, with experience in secure data handling,
                    REST API integration, and shipping apps used by thousands of users — alongside mobile games with 20M+ downloads.
                </p>
            </div>
            <Footer />
        </div>
    );
}

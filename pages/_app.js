import '../styles/globals.css';
import Script from 'next/script';

function MyApp({ Component, pageProps }) {
    return (
        <>
            {/* Google Analytics Script */}
            <Script
                async
                src="https://www.googletagmanager.com/gtag/js?id=G-5163DGPR4D"
            ></Script>
            <Script id="google-analytics" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', 'G-5163DGPR4D');
                `}
            </Script>

            {/* Renderizar la aplicación */}
            <Component {...pageProps} />
        </>
    );
}

export default MyApp;

import { useEffect, useRef, useState } from 'react';

function AppCard({ app }) {
    const cardRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = cardRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0,
                rootMargin: '50px' 
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={cardRef}
            className={`application ${isVisible ? 'visible' : ''}`}
        >
            <div style={{
                display: 'flex',
                alignItems: 'center'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%'
                }}>
                    <div
                        className="img-application"
                        style={{
                            backgroundImage: isVisible ? `url(${app.icon})` : 'none'
                        }}
                    />
                    <span className="name-application">{app.name}</span>
                </div>
            </div>
            <div style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center'
            }}>
                <a
                    href={app.url}
                    className="download-application"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Scarica
                </a>
            </div>
        </div>
    );
}

export default AppCard;

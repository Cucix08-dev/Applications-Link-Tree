function Standard() {
    const standardApplications = [
        {
            name: "7-Zip",
            icon: "https://www.7-zip.org/7ziplogo.png",
            url: "https://www.7-zip.org/download.html"
        },
        {
            name: "WinRAR",
            icon: "https://www.win-rar.com/uploads/pics/rar-archive_96.png",
            url: "https://www.win-rar.com/start.html?&L=11"
        },
        {
            name: "Google Chrome",
            icon: "https://www.google.com/chrome/static/images/chrome-logo-m100.svg",
            url: "https://www.google.com/intl/it_it/chrome/"
        },
        {
            name: "Firefox",
            icon: "https://www.firefox.com/media/img/logos/firefox/firefox-logo.svg",
            url: "https://www.firefox.com/it/download/windows/"
        },
        {
            name: "Tor",
            icon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Tor-logo-2011-flat.svg/3840px-Tor-logo-2011-flat.svg.png?utm_source=it.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
            url: "https://download.torproject.org/"
        },
        {
            name: "OperaGX",
            icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIMuLL-ZcLqUctKB_oS6fxrNCS7QKSg9Us2JY44ZTELg&s=10",
            url: "https://www.opera.com/it/download"
        }
    ];

    return (
        <>
            {standardApplications.map((app) => (
                <div key={app.name} className="application">
                    <div style={{
                        display: "flex",
                        alignItems: "center"
                    }}>
                        <div style={{
                            display: "flex",
                            alignItems: "center",
                            width: "100%"
                        }}>
                            <div className="img-application" style={{
                                backgroundImage: `url(${app.icon})`
                            }}></div>
                            <span className="name-application">{app.name}</span>
                        </div>
                        
                    </div>
                    <div style={{
                        width:"100%",
                        display: "flex",
                        justifyContent: "center"
                    }}>
                        <a href={app.url} className="download-application" target="_blank" rel="noopener noreferrer">
                            Scarica
                        </a>
                    </div>
                    
                </div>
            ))}
        </>
    );
}

export default Standard;

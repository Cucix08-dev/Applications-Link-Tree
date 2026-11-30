import AppCard from './AppCard';

function Browsers() {
    const browsers = [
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
            icon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Opera_2015_icon.svg/1280px-Opera_2015_icon.svg.png?utm_source=vec.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
            url: "https://www.opera.com/it/download"
        }
    ];

    return (
        <>
            {browsers.map((app) => (
                <AppCard key={app.name} app={app} />
            ))}
        </>
    );
}

export default Browsers;

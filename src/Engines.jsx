import AppCard from './AppCard';

function Engines() {
    const engines = [
        {
            name: "Unreal Engine",
            icon: "https://cms-assets.unrealengine.com/AVzjeqAbLRKi3W5jq0CAvz/cmb81xhrq3wmn07o5xiqxc9fk",
            url: "https://www.unrealengine.com/download"
        },
        {
            name: "Unity",
            icon: "https://unity.com/favicon.ico?favicon.3nuapaha9dmud.ico?dpl=45aa0a90eaa3a2dfaf86e18ef7f91790fbbbd3b1",
            url: "https://unity.com/releases/editor/archive"
        },
        {
            name: "Godot",
            icon: "https://godotengine.org/assets/favicon.png",
            url: "https://godotengine.org/download/windows/"
        },
        {
            name: "LOVE",
            icon: "https://love2d.org/favicon-32x32.png?v=XBJe4KgJAz",
            url: "https://love2d.org/"
        },
        {
            name: "GameMaker",
            icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTISXhXWi0t3KRzE05gHwamw0lJWwn0tnCkZanK76OmJw&s",
            url: "https://gamemaker.io/en/download"
        }
    ];

    return (
        <>
            {engines.map((app) => (
                <AppCard key={app.name} app={app} />
            ))}
        </>
    );
}

export default Engines;

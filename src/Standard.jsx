import AppCard from './AppCard';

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
            name: "Steam",
            icon: "//thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/960px-Steam_icon_logo.svg.png?utm_source=it.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
            url: "https://store.steampowered.com/about/?l=italian"
        },
        {
            name: "Epic Games",
            icon: "https://upload.wikimedia.org/wikipedia/commons/3/31/Epic_Games_logo.svg?utm_source=it.wikipedia.org&utm_campaign=index&utm_content=original",
            url: "https://store.epicgames.com/download?lang=it"
        }

        
    ];

    /* 
    TODO {
        AGGIUNGERE -> {
            TeamViewer,
            Malwarebytes,
            Curseforge,
            CapCut,
            Photoshop,
            Cisco,
            TunnelBear,
            OBS,
            Logitech GHUB,
            eDEX-UI,
            Oracle VM VirtualBox,
            Voxal,
            Notepad++,
            LOVE,
            GameMaker,
            HandBrake,
            Paint.net,
            Antigravity,
            Claude code,
            FxSound
            
        }
    }
    */

    return (
        <>
            {standardApplications.map((app) => (
                <AppCard key={app.name} app={app} />
            ))}
        </>
    );
}

export default Standard;

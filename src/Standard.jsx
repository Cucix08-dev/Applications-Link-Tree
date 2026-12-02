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
        },
        {
            name: "TeamViewer",
            icon: "https://play-lh.googleusercontent.com/ziceP9Ih1fJCDJ7Y4vtsVejEsakMD6i2bxexTl_PFxSDs6M46X02QDGzfPlIJlcDZgahzWycdixXxoIvrIaFiA=s256-rw",
            url: "https://www.teamviewer.com/it/download/windows/"
        },
        {
            name: "Malwarebytes",
            icon: "https://img.icons8.com/fluent/1200/malwarebytes.jpg",
            url: "https://www.malwarebytes.com/it/mwb-download"
        },
        {
            name: "CurseForge",
            icon: "https://raw.githubusercontent.com/MomentariyModder/branding/main/sites/links/curseforge.png",
            url: "https://www.curseforge.com/download/app"
        },
        {
            name: "CapCut",
            icon: "//sf16-web-tos-buz.capcutstatic.com/obj/capcut-web-buz-sg/common/images/lv_web-2.ico",
            url: "https://www.capcut.com/it-it/tools/desktop-video-editor?utm_medium=sem&utm_source=googleadwords_int&utm_campaign=brand&pid=359289&af_c_id=22818090612&adset_id=185907821274&ad_id=765462185683&placement=&keyword=capcut&targetid=kwd-1406970026529&matchtype=e&gad_source=1&gad_campaignid=22818090612&gbraid=0AAAAACROvhniWsResXd-JAoQg0dLJjLP8&gclid=CjwKCAiAoL_YBhAnEiwADSU8EjvwjtvtgqsTzMpQgIRN4fSpBjor3zna_KJNtyoM5OZFYgavaMIjdRoC9JUQAvD_BwE"
        },
        {
            name: "Photoshop",
            icon: "https://www.adobe.com/edu-shared/assets/images/product-icons/svg/photoshop-40.svg",
            url: "https://www.adobe.com/it/education/students/photoshop.html"
        },
        {
            name: "Cisco Packet Tracer",
            icon: "https://img.utdstc.com/icon/3c9/4ad/3c94adae7a0cb3ecc5d94d0bc68cc1e3100754ec58d905936c2f0c2742843c98:600",
            url: "https://www.netacad.com/packet-tracer-download"
        },
        {
            name: "TunnelBear",
            icon: "https://www.tunnelbear.com//static/img/download-click@2x-fRP3Ts0E.png",
            url: "https://www.tunnelbear.com/download"
        },
        {
            name: "OBS Studio",
            icon: "https://obsproject.com/assets/images/new_icon_small-r.png",
            url: "https://obsproject.com/download"
        },
        {
            name: "Logitech GHUB",
            icon: "https://www.logitechg.com/favicon-gaming.ico",
            url: "https://www.logitechg.com/it-it/software/ghub"
        },
        {
            name: "eDEX-UI",
            icon: "https://github.com/GitSquared/edex-ui/raw/master/media/logo.png",
            url: "https://github.com/gitsquared/edex-ui"
        },
        {
            name: "Oracle VirtualBox",
            icon: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Virtualbox_logo.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
            url: "https://www.oracle.com/it/virtualization/technologies/vm/downloads/virtualbox-downloads.html"
        },
        {
            name: "NCH Voxal",
            icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHkRul7_LZrRd-J6Gg6lVpgiQjtQt-0OaVyzsnb59hNA&s=10",
            url: "https://www.nchsoftware.com/voicechanger/index.html?srsltid=AY6E963ttw3RNSrOWM_LALYr3Dc95VS10fqFgaGwxo0EiHRMWvKM1aiw"
        },
        {
            name: "Notepad++",
            icon: "https://static0.makeuseofimages.com/wordpress/wp-content/uploads/2012/01/notepad_plus_intro.png",
            url: "https://notepad-plus-plus.org/downloads/"
        },
        {
            name: "HandBrake",
            icon: "https://handbrake.fr/img/logo.png",
            url: "https://handbrake.fr/downloads.php"
        },
        {
            name: "Paint.net",
            icon: "https://paint.net/favicon.ico",
            url: "https://paint.net/download.html"
        },
        {
            name: "FxSound",
            icon: "https://fxsound.org/wp-content/uploads/2024/09/103012411-1.png",
            url: "https://fxsound.org/download/"
        }
    ];

    return (
        <>
            {standardApplications.map((app) => (
                <AppCard key={app.name} app={app} />
            ))}
        </>
    );
}

export default Standard;

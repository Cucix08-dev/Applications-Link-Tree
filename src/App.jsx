import { useState, useEffect } from 'react';
import './App.css';

{/* IMPORT JSX */}
import IDES  from './IDES';
import Standard from './Standard';
import Browsers from './Browsers';
import Engines from './Engines';

{/* IMPORT ARRAYS */}
import { ides } from "./ts/const-array/ides";
import { standardApplications } from "./ts/const-array/standardApplications";
import { browsers } from "./ts/const-array/browsers";
import { engines } from "./ts/const-array/engines";

const allAppNames = [
    ...standardApplications,
    ...browsers,
    ...ides,
    ...engines
].map(app => app.name);

const allIcons = [
    "https://www.google.com/chrome/static/images/chrome-logo-m100.svg",
    "https://www.firefox.com/media/img/logos/firefox/firefox-logo.svg",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Tor-logo-2011-flat.svg/3840px-Tor-logo-2011-flat.svg.png?utm_source=it.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Opera_2015_icon.svg/1280px-Opera_2015_icon.svg.png?utm_source=vec.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
    "https://cms-assets.unrealengine.com/AVzjeqAbLRKi3W5jq0CAvz/cmb81xhrq3wmn07o5xiqxc9fk",
    "https://unity.com/favicon.ico?favicon.3nuapaha9dmud.ico?dpl=45aa0a90eaa3a2dfaf86e18ef7f91790fbbbd3b1",
    "https://godotengine.org/assets/favicon.png",
    "https://love2d.org/favicon-32x32.png?v=XBJe4KgJAz",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTISXhXWi0t3KRzE05gHwamw0lJWwn0tnCkZanK76OmJw&s",
    "https://antigravity.google/favicon.svg",
    "https://www.7-zip.org/7ziplogo.png",
    "https://www.win-rar.com/uploads/pics/rar-archive_96.png",
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/960px-Steam_icon_logo.svg.png?utm_source=it.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
    "https://upload.wikimedia.org/wikipedia/commons/3/31/Epic_Games_logo.svg?utm_source=it.wikipedia.org&utm_campaign=index&utm_content=original",
    "https://play-lh.googleusercontent.com/ziceP9Ih1fJCDJ7Y4vtsVejEsakMD6i2bxexTl_PFxSDs6M46X02QDGzfPlIJlcDZgahzWycdixXxoIvrIaFiA=s256-rw",
    "https://img.icons8.com/fluent/1200/malwarebytes.jpg",
    "https://raw.githubusercontent.com/MomentariyModder/branding/main/sites/links/curseforge.png",
    "https://sf16-web-tos-buz.capcutstatic.com/obj/capcut-web-buz-sg/common/images/lv_web-2.ico",
    "https://www.adobe.com/edu-shared/assets/images/product-icons/svg/photoshop-40.svg",
    "https://img.utdstc.com/icon/3c9/4ad/3c94adae7a0cb3ecc5d94d0bc68cc1e3100754ec58d905936c2f0c2742843c98:600",
    "https://www.tunnelbear.com//static/img/download-click@2x-fRP3Ts0E.png",
    "https://obsproject.com/assets/images/new_icon_small-r.png",
    "https://www.logitechg.com/favicon-gaming.ico",
    "https://github.com/GitSquared/edex-ui/raw/master/media/logo.png",
    "https://upload.wikimedia.org/wikipedia/commons/d/d5/Virtualbox_logo.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHkRul7_LZrRd-J6Gg6lVpgiQjtQt-0OaVyzsnb59hNA&s=10",
    "https://static0.makeuseofimages.com/wordpress/wp-content/uploads/2012/01/notepad_plus_intro.png",
    "https://handbrake.fr/img/logo.png",
    "https://paint.net/favicon.ico",
    "https://fxsound.org/wp-content/uploads/2024/09/103012411-1.png",
];


function App() {
    const [page, setPage] = useState(0);
    const [headerTitle, setHeaderTitle] = useState("Application Link Tree");

    const handlePage = (newPage) => {
        setPage(newPage);
    };

    useEffect(() => {
        if (allIcons.length === 0) return;

        let lastIndex = -1;
        const speedMs = 150;

        const intervalId = setInterval(() => {
            let randomIndex;
            do {
                randomIndex = Math.floor(Math.random() * allIcons.length);
            } while (allIcons.length > 1 && randomIndex === lastIndex);
            lastIndex = randomIndex;

            let link = document.querySelector("link[rel*='icon']");
            if (!link) {
                link = document.createElement('link');
                link.rel = 'icon';
                document.head.appendChild(link);
            }
            link.href = allIcons[randomIndex];
        }, speedMs);

        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        if (allAppNames.length === 0) return;

        let isMounted = true;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
        const defaultTitle = "Application Link Tree";

        const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

        const generateGlitch = (length) => {
            let result = '';
            for (let i = 0; i < length; i++) {
                result += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return result;
        };

        const runTitleCycle = async () => {
            while (isMounted) {
                setHeaderTitle(defaultTitle);
                await sleep(2500);
                if (!isMounted) break;

                const randomApp = allAppNames[Math.floor(Math.random() * allAppNames.length)];

                for (let i = 0; i < 6; i++) {
                    if (!isMounted) break;
                    setHeaderTitle(generateGlitch(randomApp.length));
                    await sleep(35);
                }
                if (!isMounted) break;

                setHeaderTitle(randomApp);
                await sleep(400);
                if (!isMounted) break;

                for (let i = 0; i < 4; i++) {
                    if (!isMounted) break;
                    setHeaderTitle(generateGlitch(defaultTitle.length));
                    await sleep(35);
                }
            }
        };

        runTitleCycle();

        return () => {
            isMounted = false;
        };
    }, []);


    return (
        <>
            <header>
                <h1 id='title-page'>{headerTitle}</h1>
                <nav>
                    <ul>
                        <li className={page === 0 ? 'selected' : ''} onClick={() => handlePage(0)}>Standard</li>
                        <li className={page === 1 ? 'selected' : ''} onClick={() => handlePage(1)}>Browsers</li>
                        <li className={page === 2 ? 'selected' : ''} onClick={() => handlePage(2)}>IDES</li>
                        <li className={page === 3 ? 'selected' : ''} onClick={() => handlePage(3)}>Engines</li>
                    </ul>
                </nav>
            </header>

            <main>
                {page === 0 && <Standard setPage={setPage} />}
                {page === 1 && <Browsers setPage={setPage} />}
                {page === 2 && <IDES setPage={setPage} />}
                {page === 3 && <Engines setPage={setPage} />}
            </main>
        </>
    );
}

export default App;

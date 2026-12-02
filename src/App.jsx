import { useState, useEffect } from 'react';
import './App.css';
import IDES from './IDES';
import Standard from './Standard';
import Browsers from './Browsers';
import Engines from './Engines';
import LocalAI from './LocalAI';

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

    const handlePage = (newPage) => {
        setPage(newPage);
    };

    useEffect(() => {
        let isMounted = true;
        let animationFrameId;

        const startHyperFavicon = async () => {
            const canvas = document.createElement('canvas');
            canvas.width = 32;
            canvas.height = 32;
            const ctx = canvas.getContext('2d');

            const promises = allIcons.map((url) => {
                return new Promise((resolve) => {
                    const img = new Image();
                    img.crossOrigin = 'anonymous';
                    img.src = url.startsWith('//') ? `https:${url}` : url;

                    img.onload = () => {
                        try {
                            ctx.clearRect(0, 0, 32, 32);
                            ctx.drawImage(img, 0, 0, 32, 32);
                            resolve(canvas.toDataURL('image/png'));
                        } catch {
                            resolve(null); 
                        }
                    };
                    img.onerror = () => resolve(null);
                });
            });

            const validIcons = (await Promise.all(promises)).filter(Boolean);
            if (!isMounted || validIcons.length === 0) return;

            let lastIndex = -1;
            let lastTime = 0;
            const speedMs = 50; 

            const updateFavicon = (timestamp) => {
                if (!isMounted) return;

                if (timestamp - lastTime >= speedMs) {
                    lastTime = timestamp;

                    let randomIndex;
                    do {
                        randomIndex = Math.floor(Math.random() * validIcons.length);
                    } while (validIcons.length > 1 && randomIndex === lastIndex);
                    lastIndex = randomIndex;

                    const oldLink = document.querySelector("link[rel*='icon']");
                    const newLink = document.createElement('link');
                    newLink.rel = 'icon';
                    newLink.type = 'image/png';
                    newLink.href = validIcons[randomIndex];

                    if (oldLink) {
                        document.head.replaceChild(newLink, oldLink);
                    } else {
                        document.head.appendChild(newLink);
                    }
                }

                animationFrameId = requestAnimationFrame(updateFavicon);
            };

            animationFrameId = requestAnimationFrame(updateFavicon);
        };

        startHyperFavicon();

        return () => {
            isMounted = false;
            if (animationFrameId) cancelAnimationFrame(animationFrameId);
        };
    }, []);




    return (
        <>
            <header>
                <h1>Application Link Tree</h1>
                <nav>
                    <ul>
                        <li className={page === 0 ? 'selected' : ''} onClick={() => handlePage(0)}>Standard</li>
                        <li className={page === 1 ? 'selected' : ''} onClick={() => handlePage(1)}>Browsers</li>
                        <li className={page === 2 ? 'selected' : ''} onClick={() => handlePage(2)}>IDES</li>
                        <li className={page === 3 ? 'selected' : ''} onClick={() => handlePage(3)}>Engines</li>
                        <li className={page === 4 ? 'selected' : ''} onClick={() => handlePage(4)}>Local AI</li>
                    </ul>
                </nav>
            </header>

            <main>
                {page === 0 && <Standard setPage={setPage} />}
                {page === 1 && <Browsers setPage={setPage} />}
                {page === 2 && <IDES setPage={setPage} />}
                {page === 3 && <Engines setPage={setPage} />}
                {page === 4 && <LocalAI setPage={setPage} />}
            </main>
        </>
    );
}

export default App;

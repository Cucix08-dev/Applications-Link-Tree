import AppCard from './AppCard';

function IDES() {
    const ides = [
        {
            name: "Visual Studio Code",
            icon: "https://code.visualstudio.com/assets/branding/code-stable.png",
            url: "https://code.visualstudio.com/download"
        },
        {
            name: "IntelliJ IDEA",
            icon: "https://resources.jetbrains.com/storage/products/intellij-idea/img/meta/intellij-idea_logo_300x300.png",
            url: "https://www.jetbrains.com/idea/download/"
        },
        {
            name: "PyCharm",
            icon: "https://resources.jetbrains.com/storage/products/pycharm/img/meta/pycharm_logo_300x300.png",
            url: "https://www.jetbrains.com/pycharm/download/"
        },
        {
            name: "WebStorm",
            icon: "https://resources.jetbrains.com/storage/products/webstorm/img/meta/webstorm_logo_300x300.png",
            url: "https://www.jetbrains.com/webstorm/download/"
        },
        {
            name: "PhpStorm",
            icon: "https://resources.jetbrains.com/storage/products/phpstorm/img/meta/phpstorm_logo_300x300.png",
            url: "https://www.jetbrains.com/phpstorm/download/"
        },
        {
            name: "RubyMine",
            icon: "https://resources.jetbrains.com/storage/products/rubymine/img/meta/rubymine_logo_300x300.png",
            url: "https://www.jetbrains.com/ruby/download/"
        },
        {
            name: "CLion",
            icon: "https://resources.jetbrains.com/storage/products/clion/img/meta/clion_logo_300x300.png",
            url: "https://www.jetbrains.com/clion/download/"
        },
        {
            name: "GoLand",
            icon: "https://resources.jetbrains.com/storage/products/goland/img/meta/goland_logo_300x300.png",
            url: "https://www.jetbrains.com/go/download/"
        },
        {
            name: "Rider",
            icon: "https://resources.jetbrains.com/storage/products/rider/img/meta/rider_logo_300x300.png",
            url: "https://www.jetbrains.com/rider/download/"
        },
        {
            name: "DataGrip",
            icon: "https://resources.jetbrains.com/storage/products/datagrip/img/meta/datagrip_logo_300x300.png",
            url: "https://www.jetbrains.com/datagrip/download/"
        },
        {
            name: "DataSpell",
            icon: "https://raw.githubusercontent.com/JetBrains/logos/master/products/dataspell/dataspell.png",
            url: "https://www.jetbrains.com/dataspell/download/"
        },
        {
            name: "RustRover",
            icon: "https://raw.githubusercontent.com/JetBrains/logos/master/products/rustrover/rustrover.png",
            url: "https://www.jetbrains.com/rust/download/"
        },
        {
            name: "Aqua",
            icon: "https://raw.githubusercontent.com/JetBrains/logos/master/products/aqua/aqua.png",
            url: "https://www.jetbrains.com/aqua/download/"
        },
        {
            name: "Fleet",
            icon: "https://raw.githubusercontent.com/JetBrains/logos/master/products/fleet/fleet.png",
            url: "https://www.jetbrains.com/fleet/download/"
        },
        {
            name: "MPS",
            icon: "https://resources.jetbrains.com/storage/products/mps/img/meta/mps_logo_300x300.png",
            url: "https://www.jetbrains.com/mps/download/"
        }
    ]

    return (
        <>
            {ides.map((ide) => (
                <AppCard key={ide.name} app={ide} />
            ))}
        </>
    );
}

export default IDES;
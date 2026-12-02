import AppCard from './AppCard';

function LocalAI() {
    const localAI = [
        {
            name: "Antigravity",
            icon: "https://antigravity.google/favicon.svg",
            url: "https://antigravity.google/download/"
        }
    ];

    return (
        <>
            {localAI.map((app) => (
                <AppCard key={app.name} app={app} />
            ))}
        </>
    );
}

export default LocalAI;

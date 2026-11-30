function AppCard({ app }) {
    return (
        <div className="application">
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
                        style={{ backgroundImage: `url(${app.icon})` }}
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

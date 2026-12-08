import AppCard from './AppCard';
import { browsers } from "./ts/constants/browsers";

function Browsers() {
    return (
        <>
            {browsers.map((app) => (
                <AppCard key={app.name} app={app} />
            ))}
        </>
    );
}

export default Browsers;

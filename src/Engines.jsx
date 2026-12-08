import AppCard from './AppCard';
import { engines } from "./ts/const-array/engines";

function Engines() {
    return (
        <>
            {engines.map((app) => (
                <AppCard key={app.name} app={app} />
            ))}
        </>
    );
}

export default Engines;

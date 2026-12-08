import AppCard from './AppCard';
import { standardApplications } from "./ts/const-arrays/standardApplications";

function Standard() {
    return (
        <>
            {standardApplications.map((app) => (
                <AppCard key={app.name} app={app} />
            ))}
        </>
    );
}

export default Standard;

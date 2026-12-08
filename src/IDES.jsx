import AppCard from './AppCard';
import { ides } from "./ts/const-array/ides";

function IDES() {
    return (
        <>
            {ides.map((ide) => (
                <AppCard key={ide.name} app={ide} />
            ))}
        </>
    );
}

export default IDES;
import { useState } from 'react';
import './App.css';
import IDES from './IDES';
import Standard from './Standard';
import Browsers from './Browsers';
import Engines from './Engines';
import LocalAI from './LocalAI';

function App() {
    const [page, setPage] = useState(0);

    const handlePage = (newPage) => {
        setPage(newPage);
    };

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

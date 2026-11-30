import { useState } from 'react';
import './App.css';
import IDES from './IDES';
import Standard from './Standard';
import Browsers from './Browsers';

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
                    </ul>
                </nav>
            </header>

            <main>
                {page === 0 && <Standard setPage={setPage} />}
                {page === 1 && <Browsers setPage={setPage} />}
                {page === 2 && <IDES setPage={setPage} />}
            </main>
        </>
    );
}

export default App;

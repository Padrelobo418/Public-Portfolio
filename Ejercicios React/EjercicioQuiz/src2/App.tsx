import "./Components/MultipleChoise";
import { useState } from "react";
function App() {
    const [iniciado, setIniciado] = useState(false);
    if (iniciado) {
        return <MultipleChoise />;
    }
    return (
        <button type="button" id="start" onClick={(setIniciado(true))}>Iniciar</button>
    );
}

export default App;
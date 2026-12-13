import { useState } from "react";
import "./App.css";
import { Quiz } from "./Components/Quiz";
import { Resultado } from "./Components/Resultado";
type Pantalla = "inicio" | "quiz" | "resultado";

export function App() {
    const [pantalla, setPantalla] = useState<Pantalla>("inicio");
    return (
        <main>
            {pantalla === "inicio" && (
                <div>
                    <h1>Bienvenido al Quiz</h1>
                    <button type="button" onClick={() => setPantalla("quiz")}>
                        Iniciar Quiz
                    </button>
                </div>
            )}
            {pantalla === "quiz" && (
                <Quiz
                    onTerminar={() => setPantalla("resultado")}
                    onVolverInicio={() => setPantalla("inicio")}
                />
            )}
            {pantalla === "resultado" && (
                <Resultado onReiniciar={() => setPantalla("inicio")} />
            )}
        </main>
    );
}

export default App;
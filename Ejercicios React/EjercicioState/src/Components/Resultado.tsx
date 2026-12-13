type ResultadoProps = {
    onReiniciar: () => void;
};

export function Resultado({ onReiniciar }: ResultadoProps) {
    return (
        <div>
            <h1>Resultado</h1>
            <p>¡Felicidades! Has completado el quiz.</p>
            <button type="button" onClick={onReiniciar}>
                Reiniciar Quiz
            </button>
        </div>
    );
}

export default Resultado;
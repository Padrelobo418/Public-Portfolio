type QuizProps = {
    onTerminar: () => void;
};

export function Quiz({ onTerminar, onVolverInicio }: QuizProps) {
    return (
        <div>
            <h1>Quiz</h1>
            <p>¿Cuál es la capital de Australia?</p>
            <div className="grid-container">
                <button className="error">Sidney</button>
                <button className="error">Melbourne</button>
                <button className="success" onClick={onTerminar}>
                    Canberra
                </button>
                <button className="error">Brisbane</button>
            </div>
            <button type="button" onClick={onVolverInicio}>
                Volver al inicio
            </button>
            <button type="button" onClick={onTerminar}>
                Terminar Quiz
            </button>
        </div>
    );
}

export default Quiz;

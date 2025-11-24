import {useState} from "react";
import Button from "./button";
import "./calculadora.css";

const Contador = () => {
    const [contador, setContador] = useState("0");
    const [operacion, setOperacion] = useState(null);
    const [operando, setOperando] = useState(0);
    const [nuevaOperacion, setNuevaOperacion] = useState(true);

    const InputNumber = (num) => {
        if (contador === "0" || nuevaOperacion) {
            setContador(num.toString());
            setNuevaOperacion(false);
        } else {
            setContador(contador + num.toString());
        }
    };

    function reiniciar() {
        setContador("0");
        setOperacion(null);
        setOperando(0);
        setNuevaOperacion(true);
    }
  
    function sumar() {
        if (operacion && !nuevaOperacion) {
            calcular();
        }
        setOperando(parseFloat(contador) || 0);
        setOperacion('+');
        setNuevaOperacion(true);
    }

    function restar() {
        if (operacion && !nuevaOperacion) {
            calcular();
        }
        setOperando(parseFloat(contador) || 0);
        setOperacion('-');
        setNuevaOperacion(true);
    }

    function multiplicar() {
        if (operacion && !nuevaOperacion) {
            calcular();
        }
        setOperando(parseFloat(contador) || 0);
        setOperacion('*');
        setNuevaOperacion(true);
    }

    function dividir() {
        if (operacion && !nuevaOperacion) {
            calcular();
        }
        setOperando(parseFloat(contador) || 0);
        setOperacion('/');
        setNuevaOperacion(true);
    }

    function calcular() {
        const num1 = operando;
        const num2 = parseFloat(contador) || 0;
        let resultado = 0;

        switch (operacion) {
            case '+':
                resultado = num1 + num2;
                break;
            case '-':
                resultado = num1 - num2;
                break;
            case '*':
                resultado = num1 * num2;
                break;
            case '/':
                resultado = num2 !== 0 ? num1 / num2 : 0;
                break;
            default:
                resultado = num2;
        }

        setContador(resultado.toString());
        setOperacion(null);
        setOperando(0);
        setNuevaOperacion(true);
    }

    function resultado() {
        if (operacion && !nuevaOperacion) {
            calcular();
        }
    }

    return (
        <div className="calculadora-container">
            <h2 className="calculadora-titulo">Calculadora</h2>
            <div className="calculadora-display">
                {contador}
            </div>
            
            <div className="calculadora-operaciones">
                <Button onClick={reiniciar} className="btn-limpiar">C</Button>
                <Button onClick={dividir} className="btn-operacion">÷</Button>
                <Button onClick={multiplicar} className="btn-operacion">×</Button>
                <Button onClick={restar} className="btn-operacion">-</Button>
            </div>

            <div className="calculadora-numeros">
                <Button onClick={() => InputNumber(7)}>7</Button>
                <Button onClick={() => InputNumber(8)}>8</Button>
                <Button onClick={() => InputNumber(9)}>9</Button>
                <Button onClick={() => InputNumber(4)}>4</Button>
                <Button onClick={() => InputNumber(5)}>5</Button>
                <Button onClick={() => InputNumber(6)}>6</Button>
                <Button onClick={() => InputNumber(1)}>1</Button>
                <Button onClick={() => InputNumber(2)}>2</Button>
                <Button onClick={() => InputNumber(3)}>3</Button>
            </div>

            <div className="calculadora-fila-inferior">
                <Button onClick={() => InputNumber(0)} className="btn-cero">0</Button>
                <Button onClick={sumar} className="btn-operacion">+</Button>
                <Button onClick={resultado} className="btn-igual">=</Button>
            </div>
        </div>
    );
}

export default Contador;
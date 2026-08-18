import { useState } from "react";
import styles from "./BotaoCurtir.module.css";
import { Heart } from "lucide-react"

function BotaoCurtir() {
    const [contador, setContador] = useState(0)

    function Contar() {
        setContador(contador+1) 
    }

    return (
        <div className={styles.container}>
            <button className={styles.buttonLike} onClick={Contar}>
                <Heart size={22} color="#fff" />
            </button>
            <p><strong>curtidas:</strong> {contador}</p>
        </div>
    );
}

export default BotaoCurtir;
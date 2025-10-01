import { useState } from "react"

export default function Nivel(){
    const [nvlHtml, setNvlHtml] = useState(50);
    const [nvlCss, setNvlCss] = useState(50);
    const [nvlScript, setNvlScript] = useState(50);
    const [nvlReact, setNvlReact] = useState(50);

    const nvl_minimo = 0;
    const nvl_maximo = 100;
    return(
        <div className="niveles">
            <div className="nvl">
                <label for="nivel1"><strong>html:</strong></label>
                <input 
                    type="range" 
                    id="nivel1"
                    min={nvl_minimo}
                    max={nvl_maximo}
                    value={nvlHtml}
                    onChange={(e) => setNvlHtml(e.target.value)}
                />
                <span>{nvlHtml}%</span>
            </div>
            <div className="nvl">
                <label for="nivel1"><strong>css:</strong></label>
                <input 
                    type="range" 
                    id="nivel1"
                    min={nvl_minimo}
                    max={nvl_maximo}
                    value={nvlCss}
                    onChange={(e) => setNvlCss(e.target.value)}

                />
                <span>{nvlCss}%</span>
            </div>
            <div className="nvl">
                <label for="nivel1"><strong>javascript:</strong></label>
                <input 
                    type="range" 
                    id="nivel1"
                    min={nvl_minimo}
                    max={nvl_maximo}
                    value={nvlScript}
                    onChange={(e) => setNvlScript(e.target.value)}
                />
                <span>{nvlScript}%</span>
            </div>
            <div className="nvl">
                <label for="nivel1"><strong>React:</strong></label>
                <input 
                    type="range" 
                    id="nivel1"
                    min={nvl_minimo}
                    max={nvl_maximo}
                    value={nvlReact}
                    onChange={(e) => setNvlReact(e.target.value)}
                />
                <span>{nvlReact}%</span>
            </div>
        </div>
    )
}
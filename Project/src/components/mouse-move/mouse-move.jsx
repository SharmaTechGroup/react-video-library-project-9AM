import { useState } from "react"

export function MouseMove(){

    const [imgStyles, setImgStyles] = useState({position:null, left:null, top:null});

    function handleMousemove(e){
        setImgStyles({
            position: 'fixed',
            left: e.clientX + 'px',
            top: e.clientY + 'px'
        })
    }

    return(
        <div onMouseMove={handleMousemove} className="container-fluid">
            <div style={{height:'1000px'}}>
                <h1>Move mouse pointer to test</h1>
            </div>
            <img src="flag.gif" style={imgStyles} width="50" height="50" />
        </div>
    )
}
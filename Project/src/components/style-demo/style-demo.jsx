import { useState } from 'react';
import './style-demo.css';

export function StyleDemo(){
 
    const [imageAnimation, setImageAnimation] = useState({animationName:'Spin', animationDuration:'5s', animationIterationCount:'infinite', animationTimingFunction:'linear'});

    function handleMouseDown(){
        setImageAnimation({animationName:'Spin', animationDuration:'1s', animationIterationCount:'infinite', animationTimingFunction:'linear'});
    }

    function handleMouseUp(){
        setImageAnimation({animationName:'Spin', animationDuration:'5s', animationIterationCount:'infinite', animationTimingFunction:'linear'});
    }

    return(
        <div className="d-flex justify-content-center align-items-center" style={{height:'100vh'}}>
            <img style={imageAnimation} onMouseDown={handleMouseDown} onMouseUp={handleMouseUp} src="react.svg" width="200" height="200" />

            
        </div>
    )
}
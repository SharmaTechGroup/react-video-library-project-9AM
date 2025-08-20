import { useEffect, useRef, useState } from "react";

export function ThrottleDemo(){

   
    const [millSec, setMs] = useState(0);
    const [second, setSec] = useState();

    let thread = useRef(null);

     var ms = 0;
     var sec = 0;
    function StartTimer(){
       
        ms++;
        setMs(ms);
        if(ms===999){
            sec++;
            setSec(sec);
            ms=0;
        }
    }

    function handleStartClick(){
       thread.current =  setInterval(StartTimer,1);
    }
    
    function handleCancelClick(){
        clearInterval(thread.current);
        setMs(0);
        setSec(0);
    }

    useEffect(()=>{
        
    },[])

    return(
        <div className="container-fluid d-flex justify-content-center">
           <div className=" w-50">
            <div className="mt-4 row">
                <div className="col border border-1 p-2"> 00 h </div>
                <div className="col border border-1 p-2"> 00 m </div>
                <div className="col border border-1 p-2"> {second} s </div>
                <div className="col border border-1 p-2"> {millSec} ms </div>
           </div>
           <div className="mt-3">
                <button onClick={handleStartClick} className="btn btn-primary mx-2">Start</button>
                <button onClick={handleCancelClick} className="btn btn-dark">Cancel</button>
           </div>
           </div>
        </div>
    )
}
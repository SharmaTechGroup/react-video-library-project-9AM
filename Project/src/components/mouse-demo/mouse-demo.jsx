import axios from "axios";
import { useEffect, useState } from "react";
import './mouse-demo.css';

export function MouseDemo(){

    const [mobiles, setMobiles] = useState([{img_src:null}]);
    const [previewImage, setPreviewImage] = useState('m1.png');

    useEffect(()=>{

        axios.get('mobiles.json')
        .then(response=> {
            setMobiles(response.data);
        })

    },[])

    function handleMouseover(e){
        setPreviewImage(e.target.src);
    }

    return(
        <div className="container-fluid">
            <div className="row mt-4">
                <div className="col-1">
                    {
                        mobiles.map(mobile => 
                        <div key={mobile.img_src} className="my-4">
                            <img onMouseOver={handleMouseover} className="border-style" width="50" height="50" src={mobile.img_src} />
                        </div>
                       )
                    }
                </div>
                <div className="col-11">
                    <img width="400" src={previewImage} height="400" />
                </div>
            </div>
        </div>
    )
}
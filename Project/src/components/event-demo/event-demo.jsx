import { useState } from "react"

export function EventDemo(){
    const [username, setUserName] = useState('John');

    function handleNameChange(e){
        setUserName(e.target.value);
    }

    function handleDetailsClick(e, ...product){
        var [id, name, stock] = product;
        alert(`Id=${id}\nName=${name}\nStock=${stock}\nButton Name=${e.target.name}`);
    }

    return(
        <div className="container-fluid">
            <div className="mt-4">
                User Name : <input type="text" onChange={handleNameChange} value={username} />
                <p> Hello ! {username} </p>
            </div>
            <button name="Details" id="btnDetails" onClick={(e)=>{ handleDetailsClick(e, 1, 'TV', true) }} >Details</button>
        </div>
    )
}
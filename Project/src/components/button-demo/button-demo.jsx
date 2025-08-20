
export function ButtonDemo(){

    function handleDoubleClick(){
        window.open('m1.png', 'Mobile', 'width=400 height=400');
    }
    function handleContextMenu(){
        document.oncontextmenu = function(){
             alert('Right Click Not Allowed');
             return false;
        }
    }

    return(
        <div className="container-fluid" onContextMenu={handleContextMenu}>
            <h2>Button Events</h2>
            <img onDoubleClick={handleDoubleClick} src="m1.png" width="100" height="100" />
            <p>Double Click to view large</p>
        </div>
    )
}
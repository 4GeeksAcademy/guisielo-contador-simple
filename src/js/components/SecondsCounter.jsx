import React from "react";

const SecondsCounter = (props) => {
    const timeString=props.seconds.toString();
    const time=timeString.padStart(6,"0");
    
    return  <div className="d-inline-flex align-items-center box my-2 gap-3 rounded-4 bg-secondary">
            <i className="fa-regular fa-clock font-size"></i>
            {
                time.split("").map((num,index) => {
                    return (
                        <span key = {index} className = "box font-size p-2 rounded-4">{num}</span>
                    )
                }) 

            }
        </div>
}

export default SecondsCounter;
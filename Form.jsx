import React,{useState} from "react";

function Form(props){


    return(
        <>
            <div>
                <h2>Welcome {props.na}</h2>
                <h2>your email is : {props.em}</h2>
            </div>
            
        </>
    );
}

export default Form;
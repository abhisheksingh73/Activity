//creating a counter using functional component 


// class Counter extends React.Component{
//     constructor(){
//         super();
//         this.state = {a:0}
//     }
//     increment=()=>{
//        this.setState({a:this.state.a+1})
//     }
//     decrement=()=>{
//         this.setState({a:this.state.a-1})
//     }
//     render(){
//         return(
//             <>
//             <h2>Value is : {this.state.a}</h2>
//             <button onClick={this.increment}>+</button>
//             <button onClick={this.decrement}>-</button>
//             </>
//         );
//     }

// }
import React,{useState} from "react";
function Counter(){
    const [a, setA] = useState(0);
    function increment(){
        setA(a+1);
        console.log(a+1);
    }
    function decrement(){
        setA(a-1);
        console.log(a-1);
    }
    return(
        <>
        <h2>Value is : {a}</h2>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        </>
    );
}
export default Counter;



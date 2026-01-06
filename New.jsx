// import React from "react";


// class New extends React.Component {
//     constructor(props) {
//       super(props);
//       this.state = {
//         name: props.name
//       };
//     }
  
//     changeName = () => {
//       this.setState({ name: "Amit" });
//     };
  
//     render() {
//       return (
//         <>
//           <h2>{this.state.name}</h2>
//           <button onClick={this.changeName}>Change Name</button>
//         </>
//       );
//     }
//   }
  
import React,{useState} from "react";

function New(){
  const [name ,setName] = useState("Abhishek");

  function changeName(){
    setName("Amit");
  }
  return(
    <>
    <h2>my name is :{name}</h2>
    <button onClick={changeName}>Change name</button>
    </>
  );
}
export default New;
import LightToggle from "./LightToggle";
import Message , { Greet } from  "./Message";

function App() {
  return(
    <>
      <Message/>
      <p>{Greet()}</p> 
      <LightToggle/>
    </>
  );
}

export default App;
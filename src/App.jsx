import "./App.css";
import Student from "./components/Student";

function App() {
  return (
    <>
    <div className="container">
         <h1 className="heading">Student Cards</h1>
    </div>

    <div className="cards">
      <Student
  name="Pepe"
  age={40}
  city="Lisbon"
  image="/images/af2554129664595.616fde6237688.png"
/>
      <Student
  name="Ramos"
  age={38}
  city="Madrid"
  image="/images/ChatGPT Image Jul 1, 2026, 11_09_38 AM.png"
/>
      <Student
  name="Paolo Maldini"
  age={50}
  city="Milan"
  image="/images/GettyImages-1239606211.avif"
/>
    </div>
    </>
  )
}

export default App;
import UrlForm from "./components/UrlForm";
import "./App.css";

const App = () => {
  return (
    <div style={{display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",minHeight:"50vh",width:"100%", fontFamily: "Arial" }}>
      <h2>URL Shortener</h2>
      <UrlForm />
    </div>
  );
};

export default App;

import "./App.css";
import Arena from "./components/Arena";
import Characters from "./components/Characters";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";

function App() {
  return (
    <>
      <Header></Header>
      <Hero></Hero>
      <Characters></Characters>
      <Arena></Arena>
      <Footer></Footer>
    </>
  );
}

export default App;

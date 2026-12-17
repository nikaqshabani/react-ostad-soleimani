
import Navbar from "./components/Navbar";
import Cards from "./components/Card";
import Slider from "./components/Slider";
import "./App.css";

const App = () => {
  return (
    <>
      <Navbar />

      <main id="home">
        <Slider />
        <Cards />
      </main>

      <footer id="contact">
        <p>My Website © 2026</p>
      </footer>
    </>
  );
};

export default App;

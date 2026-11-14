import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

export default App;

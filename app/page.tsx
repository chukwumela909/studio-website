import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
      </main>
    </>
  );
}

import Image from "next/image";
import Header from "./components/shared/header";
import Hero from "./components/hero/hero";
import Us from "./components/us/us";
import Service from "./components/service/service";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Us />
      <Service />
    </>
  );
}

import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Works } from "@/components/sections/works";

export default function Home() {
  return (
    <>
      <Hero />
      <Works />
      <Services />
      <Process />
    </>
  );
}

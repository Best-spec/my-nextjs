import Image from "next/image";
import Header from "@/src/components/header";
import { Renderitems } from "@/src/components/header";

export default function Home() {
  return (
    <>
      <div className="flex justify-center align-center gap-4 py-2 h-16 bg-slate-300">
        <ul><li>home</li></ul>
        <ul><li>about</li></ul>
        <ul><li>feedback</li></ul>
        <ul><li>other</li></ul>
        <h1>boonyarit</h1>
      </div>
      <Header name={'boonyarit'} surname={'thanonna'}/>
      <Renderitems />
    </>
  );
}

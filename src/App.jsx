import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function App() {
  useGSAP(()=>{
    gsap.fromTo('#box', {
      x:-125,
      duration:2,

    },{
      x:125,
      repeat:-1,
      yoyo:true,
      rotation:360,
      duration:2,
    })
  },[])

  return (
  <>
  <title>Language Learning Hub</title>  
  <main>
  <div className="bg-neutral-900 min-h-screen text-zinc-50">
    <h1 className="text-center text-3xl">Language Learning Hub</h1>
    <div className="flex items-center justify-center h-100">
      <div id="box" className="w-20 h-20 bg-indigo-50 rounded-lg"></div>
  </div>
  </div>
  </main>
  </>
  );
}

export default App;

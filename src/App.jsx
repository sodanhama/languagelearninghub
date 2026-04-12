import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { SplitText } from "gsap/all";

gsap.registerPlugin(TextPlugin, SplitText);


function App() {

  useGSAP(()=>{
    gsap.to('#language-learning-hub',{
      delay:0.5,
      opacity: 1,
      text: 'Language Learning Hub',
      className: 'text-3xl text-center font-bold p-20',

    })
    gsap.fromTo('.para',{
      opacity: 0,
      y:-20,
    },{
      opacity: 1,
      y:20,

    })
}, [])

  return (
  <>
  <title>Language Learning Hub</title>  
  <main>
<div className="text-zinc-50 min-h-screen font-mono" id="page">
    <h1 id="language-learning-hub" className="text-center text-3xl font-bold italic p-20">LLH</h1>
      <div className="container mx-auto py-10"></div>

      <h2 className="text-2xl para font-semibold text-center">Don't learn for the sake of learning.</h2>
      <h2 className="text-2xl para font-bold text-center">Learn because you're <span id="want">meant</span> to.</h2>
        <h2 className="text-2xl para font-semibold text-center">Welcome to our suite of learning resources.</h2>

</div>
  </main>
  </>
  );
}

export default App;


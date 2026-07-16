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
      className: 'text-3xl text-center font p-20',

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

      <h2 className="text-2xl para text-center">Don't learn for the sake of learning.</h2>
      <h2 className="text-2xl para text-center">Learn because you're <span id="want">meant</span> to.</h2>
      <h2 className="text-2xl para text-center">Welcome to our suite of AI enabled learning resources.</h2>

      <div className="grid align-middle justify-center py-10 text-center text-xl para">
        <div><a href="https://sodanhama.github.io/LearnJapanese" target="_blank" className="hover:text-blue-700">Learn Japanese</a></div>
        <div><a href="https://sodanhama.github.io/LearnGerman" target="_blank" className="text-gray-500 hover:text-blue-700">Learn German [Under Construction]</a></div>
      </div>

      <div className="grid align-middle justify-center text-center py-10">
        <button
          className="grid align-middle justify-center py-auto text-center text-xl para bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={() => window.open('https://forms.fillout.com/t/mpcxQjXNkius', '_blank')}
        >
          <p>RSVP</p>
        </button>
      </div>
      <div className="grid align-middle justify-center text-gray-500 py-auto text-center text-xl para">
        <p>Made with ❤️ by sodanhama</p>
      </div>
</div>
</main>
</>
  );
}

export default App;


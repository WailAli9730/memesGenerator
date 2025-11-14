import { useState, useEffect } from "react";

export default function MemeMaker() {
  const [toptext, settop] = useState("");
  const [bottomtext, setbottom] = useState("");
  const [memesData,setMemesData]=useState([])
  const [url, setUrl] = useState("https://i.imgflip.com/1g8my4.jpg");
  useEffect( ()=>{
   
    
    fetch('https://api.imgflip.com/get_memes').then(res=>res.json()).then(data=>setMemesData(data)
    )
  },[]);
  function getRandomURL() {
     const memes = memesData.data.memes;
       const randomIndex = Math.floor(Math.random() * memes.length);
      setUrl(memes[randomIndex].url);}
  return (
    <div className="con2">
      <div className="form">
        <div>
          <h3>Top text</h3>

          <input
            type="text"
            onChange={(e) => {
              settop(e.target.value);
            }}
            value={toptext}
          />
        </div>
        <div>
          <h3>Bottom text</h3>
          <input
            type="text"
            onChange={(e) => {
              setbottom(e.target.value);
            }}
            value={bottomtext}
          />
        </div>
      </div>
      <button
        onClick={() => {
          getRandomURL();
        }}
      >
        Get a new meme image
      </button>
      <div className="image">
        {toptext && <p className="toptext">{toptext}</p>}
        {bottomtext && <p className="bottomtext">{bottomtext}</p>}
        <img src={url} />
      </div>
    </div>
  );
}

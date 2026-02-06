import Card from "./components/Card";

function App() {
  return (
    <>
    <h1 className="text-6xl w-max mx-auto my-5 font-bold">Movie Cards</h1>
      <div className="flex my-5">
        <Card
          bgImg="src/assets/images/bg/AllDead_Unit_02_34038.jpg"
          logoImg="src/assets/images/Logo/allofusaredead.png"
          dir="Lee Jae-kyoo & Kim Nam-su"
          type="Thriller"
          genere="Horror"
          desc="A high school becomes ground zero for a zombie virus outbreak"
          castImg1="src/assets/images/cast/download(1).jpg"
          castImg2="src/assets/images/cast/download.jpg"
          castImg3="src/assets/images/cast/download(2).jpg"
          castImg4="src/assets/images/cast/1fc74c3b9b4feb0fbe43655cadef888e.jpg"
          castImg5="src/assets/images/cast/bfc0b816a49df7b8dff2a90a8a625e30.jpg"
        />
        <Card
          bgImg="src/assets/images/bg/wallpapersden.com_stranger-things-season-5-4k-final-poster_3163x4096.jpg"
          logoImg="src/assets/images/Logo/images.png"
          dir="Matt and Ross Duffer"
          type="Sci-fi"
          genere="Horror"
          desc="A retro, fast-paced blend of sci-fi adventure, mystery, and friendship. "
          castImg1="src/assets/images/cast/Millie_Bobby_Brown_-_MBB_-_4_-_SFM5_-_July_10,_2022_at_Stranger_Fan_Meet_5_People_Convention_(cropped).jpg"
          castImg2="src/assets/images/cast/finn-wolfhard-1420x798.jpg"
          castImg3="src/assets/images/cast/canadian-american-actor-entrepreneur-noah-schnapp-arrives-got-440nw-15480360ax.jpg"
          castImg4="src/assets/images/cast/Gaten_Matarazzo.jpg"
          castImg5="src/assets/images/cast/884936_v9_bb.jpg"
        />
        <Card
          bgImg="src/assets/images/bg/illustration-of-hindu-lord-shri-rama-with-his-wife-mata-sita-and-brother-la_f1mKntsO_thumb.jpg"
          logoImg="src/assets/images/Logo/f7f4f698b6c0bc10c8f9e813a39b4cfc-removebg-preview.png"
          dir="Ramanand Sagar"
          type="History"
          genere="Drama"
          desc="Symbolizes the victory of righteousness (dharma) over evi"
          castImg1="src/assets/images/cast/107173447.png"
          castImg2="src/assets/images/cast/deepika-chikhalia-got-name-and-fame-by-Ramanand-Sagar-Ramayana.jpg"
          castImg3="src/assets/images/cast/Sunil_Lehri.jpg"
          castImg4="src/assets/images/cast/MV5BNmMxZWUyZTItZGMwYS00NzQ5LWJlYjAtYzc2ZDkwMDdiNzAzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
          castImg5="src/assets/images/cast/images.jpg"
        />
      </div>
    </>
  );
}

export default App;

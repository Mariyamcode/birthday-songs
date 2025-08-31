import { useEffect, useState } from "react";

const songs = [
  {
    title: "tera naam doon",
    artist: "Aift aslam",
    link: "https://open.spotify.com/track/6p358EIjLEoDZI5vu99k6N?si=7d52a5d747664499",
    note: "💌 mai kehdu sabhi ko, ke tera he hai ye asar",
  },
  {
    title: "Song 2",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/0dLbrlAVPPjpPqnYfmJsWk?si=9f195595ddc645bb",
    note: "💌 The early days… when I didn’t even know how much you’d come to mean to me",
  },
  {
    title: "Song 3",
    artist: "Artist 3",
    link: "https://open.spotify.com/track/6okXGyZjrasNITqJbkgcEa?si=84bd04453d7a41b4",
    note: "💌 jo chah jo hum mai thi, phir se wahi chahat maangu",
  },
  {
    title: "Song 4",
    artist: "Artist 26",
    link: "https://open.spotify.com/track/6C2xcJw0qXbaR1bDfLDhkW?si=2011e9e80ca24922",
    note: "💌 ye tujhese he milke hua hai, Jo teri nazar ne chhuaa hai",
  },
  {
    title: "Song 5",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/3YhtsAdG71cBdaSoMb4JE7?si=f4a574bfff0e480f",
    note: "💌 bin tere na kat te din raat mere, zindagi bhar rehna tum saath mere, ho bure ya ache halat mere",
  },
  {
    title: "Song 6",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/44LaY2y6wRRlSRjsqbKnuU?si=66e30c1d193d4845",
    note: "💌 Meri Khwahish tu, Meri hazrat aasi tere utte marday ne manday nai kyun",
  },
  {
    title: "Song 7",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/1OEmd2iXU8pWG7CrKNpGUg?si=104cc819c5bc4120",
    note: "💌 Jo tu mera humdard hai, suhana har dard hai",
  },
  {
    title: "Song 8",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/5PetOhEX9N0oyBB0Keqobv?si=96f96c4bbfb84e0f",
    note: "💌 Teri ulfat mai jeeta har pal, tu ek taufa hai khuda ka",
  },
  {
    title: "Song 9",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/1ELMyeJLDHUz3cK3XTWgEi?si=724ece1edd4f40cf",
    note: "💌 This song is my little hug to myself when you’re not around… but it makes me long for you even more",
  },
  {
    title: "Song 10",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/2EN5aTDtX8852Ih3ss8Rih?si=4e7eb913cb404e1d",
    note: "💌 Was listening to this one day and suddenly u crossed my mind, since that day this song was never the same for me",
  },
  {
    title: "Song 11",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/7oDd86yk8itslrA9HRP2ki?si=2af9af98aaf74e05",
    note: "💌 Even though we are going through it and its makes u feel alone, just know that i would Die for You",
  },
  {
    title: "Song 12",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/04S1pkp1VaIqjg8zZqknR5?si=1a080735bddf4b66",
    note: "💌 I speant forever, wondering if you knew, I was enchanted to Meet You",
  },
  {
    title: "Song 13",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/2plbrEY59IikOBgBGLjaoe?si=49d2b74b042445c7",
    note: "💌 If the world was ending, I wanna be next to You",
  },
  {
    title: "Song 14",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/6I3mqTwhRpn34SLVafSH7G?si=a53a776e85b74e07",
    note: "💌 And if you can't be next to me, Your memory is ecstasy, I miss you more than life",
  },
  {
    title: "Song 15",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/3e7sxremeOE3wTySiOhGiP?si=6f03898309024851",
    note: "💌 I'll hold you when things go wrong, I'll be with you from dusk till dawn",
  },
  {
    title: "Song 16",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/5F79ZdjOwGOhUKRHx94sr1?si=3d13d3982ea6492e",
    note: "💌 I cried quietly to this, wishing you were here with me",
  },
  {
    title: "Song 17",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/4LEonC8GGn6cWzCqisoJ6W?si=b5c1f187f7914043",
    note: "💌 A little piece of your playlist that became a part on mine,",
  },
  {
    title: "Song 18",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/1hlbywc8Jhl1FFqJxAMabE?si=11e0d8a97175426b",
    note: "💌 i dont need to say much about this but yea",
  },
  {
    title: "Song 19",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/4wJa7Ua68KKSBKh55qMqb3?si=ac706a5e95b046a7",
    note: "💌 Fav actor, Fav jodi and You",
  },
  {
    title: "Song 20",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/5fKzdTKPV9vT4WEjEdxXrt?si=98ca3a9db7d342ef",
    note: "💌 Saare rishte naate haske tod du, bas tujhse dil ka rishta jodlu",
  },
  {
    title: "Song 21",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/6mTvwBzWTGDOVeCNQEqtOE?si=511cfdcf0c4c4e41",
    note: "💌 kuch bhi nahi ye jahan, tu hai toh hai ismai zindagi, ab mujhko jaana hai kahaan ke, tu he safar hai akhiri  ",
  },
  {
    title: "Song 22",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/2cPUB8EOT6AfJ8oxhyoNXL?si=74043c187cf64729",
    note: "💌 Kyun tune meri fursat ki, Kyun dil mein itni harqat ki, Ishaq mein itni barqat ki, Ye tune kya kiya ",
  },
  {
    title: "Song 23",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/7cLGKaJXLFpUU7Up34vVr1?si=70d8a492576b441c",
    note: "💌 Tere rukh se ye chera modu na, tera rasta mai chodu na ",
  },
  {
    title: "Song 24",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/30IOhjcKbULQUt66nYkUvW?si=b425136d1b5a48a4",
    note: "💌 For me, this song was always about You.",
  },
  {
    title: "Song 25",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/1juJ3mwsFerctbngtK42G4?si=02f5dec8ecd0471e",
    note: "💌 Well the songs says it all",
  },
  {
    title: "Song 26",
    artist: "Artist 2",
    link: "https://open.spotify.com/track/2EPOgSRhA90xWGVtNZwEv8?si=b9406dcdb70845af",
    note: "💌 Tu har lamha tha mujhse juda, chahe dur tha mai ya pass raha",
  },
];
// 🎉 Root Component (controls start page vs playlist)
export default function BirthdaySongsApp() {
  const [started, setStarted] = useState(false);
  const [fade, setFade] = useState("fadeIn"); // animation state

  const handleStart = () => {
    setFade("fadeOut");
    setTimeout(() => {
      setStarted(true);
      setFade("fadeIn");
    }, 1000); // match fadeOut duration
  };

  return (
    <div className={fade}>
      {!started ? <StartPage onStart={handleStart} /> : <BirthdaySongs />}
      <style>
        {`
          .fadeIn {
            animation: fadeIn 1s ease forwards;
          }
          .fadeOut {
            animation: fadeOut 1s ease forwards;
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
          }
        `}
      </style>
    </div>
  );
}

// 🎀 Cute Intro Page
function StartPage({ onStart }) {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        { id: Date.now(), left: Math.random() * 100 },
      ]);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fcb1d1, #ffe0e9)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      {/* Floating Hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          style={{
            position: "absolute",
            bottom: 0,
            left: `${heart.left}%`,
            fontSize: "2rem",
            animation: "floatUp 6s linear forwards",
          }}
        >
          ❤️
        </div>
      ))}

      <h1
        style={{
          fontSize: "2.8rem",
          fontWeight: "bold",
          color: "#fff",
          textShadow: "2px 2px 8px rgba(0,0,0,0.25)",
          animation: "fadeIn 2s ease-in-out",
        }}
      >
        🎂 Happy 26th Birthday, Abdul Aziz 💕
      </h1>
      <p
        style={{
          marginTop: "12px",
          fontSize: "1.2rem",
          color: "#fff",
          maxWidth: "500px",
          animation: "fadeIn 3s ease-in-out",
        }}
      >
       I made this as a little token of our friendship, since I couldn’t meet you or send you something real, I poured it into this instead  💖
      </p>

      <button
        onClick={onStart}
        style={{
          marginTop: "2rem",
          padding: "12px 24px",
          fontSize: "1.1rem",
          fontWeight: "bold",
          background: "#ffb6c1",
          color: "white",
          border: "none",
          borderRadius: "30px",
          cursor: "pointer",
          boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
          transition: "all 0.3s ease",
          animation: "pulse 2s infinite",
        }}
        onMouseEnter={(e) => (e.target.style.background = "#ff91a4")}
        onMouseLeave={(e) => (e.target.style.background = "#ffb6c1")}
      >
        💌 Open Your Surprise
      </button>

      <style>
        {`
          @keyframes floatUp {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(-100vh); opacity: 0; }
          }
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
}

// 🎶 Your original BirthdaySongs component (playlist)
function BirthdaySongs() {
  const [hearts, setHearts] = useState([]);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        { id: Date.now(), left: Math.random() * 100 },
      ]);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const toggleNote = (index) => {
    setRevealed((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fddde6",
        padding: "30px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Floating Hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          style={{
            position: "absolute",
            bottom: 0,
            left: `${heart.left}%`,
            fontSize: "1.5rem",
            animation: "floatUp 6s linear forwards",
          }}
        >
          ❤️
        </div>
      ))}

      <h1
        style={{
          textAlign: "center",
          fontSize: "2.5rem",
          fontWeight: "bold",
          marginBottom: "1rem",
          color: "#fff",
          textShadow: "2px 2px 10px rgba(0,0,0,0.2)",
        }}
      >
         HAPPY BIRTHDAY AZEEZ 
      </h1>
      <p
        style={{
          textAlign: "center",
          marginBottom: "2rem",
          color: "#fff",
          fontSize: "1.2rem",
        }}
      >
        26 songs that remind me of you 💖
      </p>

      <div
        style={{
          display: "grid",
          gap: "20px",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        }}
      >
        {songs.map((song, index) => (
          <div
            key={index}
            style={{
              background: "#fffbe9",
              borderRadius: "20px",
              padding: "14px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
              textAlign: "center",
              transition: "transform 0.3s ease",
              height: "auto",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            <div>
              <h2 style={{ fontSize: "1.1rem", color: "#d63384" }}>
                {song.title}
              </h2>
              <p
                style={{
                  color: "gray",
                  fontSize: "0.9rem",
                  marginBottom: "6px",
                }}
              >
                by {song.artist}
              </p>
            </div>

            {/* Spotify Player */}
            <iframe
              src={`https://open.spotify.com/embed/track/${
                song.link.split("/").pop().split("?")[0]
              }`}
              width="100%"
              height="80"
              frameBorder="0"
              allow="encrypted-media"
              style={{ borderRadius: "8px", marginBottom: "8px" }}
              title={song.title}
            ></iframe>

            {/* Reveal Note Button */}
            <button
              onClick={() => toggleNote(index)}
              style={{
                background: "#ffb6c1",
                color: "white",
                border: "none",
                borderRadius: "12px",
                padding: "6px 10px",
                cursor: "pointer",
                fontSize: "0.9rem",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#ff91a4")}
              onMouseLeave={(e) => (e.target.style.background = "#ffb6c1")}
            >
              {revealed[index] ? "💖 Hide Note" : "💌 Reveal Note"}
            </button>

            {revealed[index] && (
              <p
                style={{
                  color: "#333",
                  fontSize: "0.85rem",
                  marginTop: "8px",
                  animation: "fadeIn 0.5s ease",
                }}
              >
                {song.note}
              </p>
            )}

            {/* Ending Surprise */}
            {index === songs.length - 1 && (
              <h2
                style={{
                  fontSize: "1rem",
                  marginTop: "8px",
                  color: "#d63384",
                  animation: "pulse 2s infinite",
                }}
              >
                
                
              </h2>
            )}
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes floatUp {
            0% { transform: translateY(0); opacity: 1; }
            100% { transform: translateY(-100vh); opacity: 0; }
          }
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}
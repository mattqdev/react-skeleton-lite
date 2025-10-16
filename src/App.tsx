import { Skeleton } from "./components/Skeleton";
import "./App.css";

export function Card() {
  return (
    <div style={{backgroundColor:"#87322" ,color: "#ffff00", padding: 16, border: "1px solid #eee", borderRadius: 12 }}>
      <h3>Report settimanale</h3>
      <p>Questo è un paragrafo con qualche riga di contenuto descrittivo.</p>
      <img src="../example.png" width={240} height={120} style={{ borderRadius: 8 }} />
      <button style={{ marginTop: 8 }}>Scarica</button>
    </div>
  );
}

export default function App() {
  return (
    <>
    {"Skeleton html puro"}
    <br />
      <Skeleton>
        <div style={{ color: "#ffff00", padding: 16, border: "1px solid #eee", borderRadius: 12, backgroundColor:"#00ff00" }}>
          <h3>Report settimanale</h3>
          <p>Questo è un paragrafo con qualche riga di contenuto descrittivo.</p>
          <img src="../example.png" width={240} height={120} style={{ borderRadius: 8 }} />
          <button style={{ marginTop: 8 }}>Scarica</button>
          <input type="text" placeholder="Scrivi qualcosa..." style={{ marginTop: 8, padding: 4, borderRadius: 4, border: "1px solid #ccc", width: "100%" }} />
        </div>
      </Skeleton>

    <br />

    {"Card originale"}
    <br />

      <div style={{ color: "#ffff00", padding: 16, border: "1px solid #eee", borderRadius: 12, backgroundColor:"#00ff00" }}>
          <h3>Report settimanale</h3>
          <p>Questo è un paragrafo con qualche riga di contenuto descrittivo.</p>
          <img src="../example.png" width={240} height={120} style={{ borderRadius: 8 }} />
          <button style={{ marginTop: 8 }}>Scarica</button>
          <input type="text" placeholder="Scrivi qualcosa..." style={{ marginTop: 8, padding: 4, borderRadius: 4, border: "1px solid #ccc", width: "100%" }} />
        </div>
    </>
  );
}

import { useState } from "react";
import "./App.css";

// ===== Header =====
function Header() {
  return <header className="header">Мой сайт</header>;
}

// ===== Card =====
type CardProps = {
  title: string;
};

function Card({ title }: CardProps) {
  return <div className="card">{title}</div>;
}

// ===== Main =====
function Main() {
  const [showText, setShowText] = useState(false);
  const [bgColor, setBgColor] = useState("white");

  const items = ["React", "JavaScript", "TypeScript"];

  return (
    <main style={{ background: bgColor }} className="main">
      <h2>Основной блок</h2>

      {/* Карточки */}
      {items.map((item, index) => (
        <Card key={index} title={item} />
      ))}

      {/* Кнопки */}
      <button onClick={() => alert("Привет!")}>
        Показать сообщение
      </button>

      <button onClick={() => setBgColor("lightblue")}>
        Изменить цвет фона
      </button>

      <button onClick={() => setShowText(!showText)}>
        Показать / скрыть текст
      </button>

      {showText && <p>Вот скрытый текст 👀</p>}
    </main>
  );
}

// ===== Footer =====
function Footer() {
  return <footer className="footer">© 2026</footer>;
}

// ===== App =====
function App() {
  return (
    <div>
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
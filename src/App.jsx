import { useState } from "react";
import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";
import Image from "./components/Image.jsx";
import GoodsGallery from "./components/GoodsGallery.jsx";
import { PROFILE_DATA, TASK1_CONFIG } from "./data/task1Data.js";
import { GOODS_CONFIG, GOODS_ITEMS } from "./data/goodsData.js";

const VIEW_MODES = [
  { id: "all", label: "Усі завдання" },
  { id: "task1", label: "Завдання 1 (Лаба №4)" },
  { id: "task2", label: "Завдання 2 (Галерея товарів)" },
];

function App() {
  const [activeView, setActiveView] = useState("all");

  const showTask1 = activeView === "all" || activeView === "task1";
  const showTask2 = activeView === "all" || activeView === "task2";

  return (
    <div className="app-shell">
      <div className="app-top-bar">
        <h1 className="page-title">
          Лабораторна робота №7 — React (Варіант {TASK1_CONFIG.studentVariant})
        </h1>

        <nav className="view-tabs" aria-label="Перемикання завдань">
          {VIEW_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={`tab-btn${activeView === mode.id ? " is-active" : ""}`}
              aria-pressed={activeView === mode.id}
              onClick={() => setActiveView(mode.id)}
            >
              {mode.label}
            </button>
          ))}
        </nav>
      </div>

      <main className="tasks-stack">
        {showTask1 && (
          <section
            className="task-card"
            aria-label="Завдання 1: Компоненти Header, Content, Image"
          >
            <Header fullName={PROFILE_DATA.fullName} />
            <Content
              profile={PROFILE_DATA}
              variant={TASK1_CONFIG.studentVariant}
              startOrderIndex={TASK1_CONFIG.headerElementsCount + 1}
              colorSchemes={TASK1_CONFIG.colorSchemes}
            />
            <Image
              city={PROFILE_DATA.city}
              controls={TASK1_CONFIG.imageControls}
            />
          </section>
        )}

        {showTask2 && (
          <GoodsGallery
            title={GOODS_CONFIG.sectionTitle}
            items={GOODS_ITEMS}
            currency={GOODS_CONFIG.currency}
          />
        )}
      </main>
    </div>
  );
}

export default App;
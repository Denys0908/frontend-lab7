/**
 * Конвертує SVG-розмітку у Data URI для тега <img src="...">,
 * щоб зображення товарів завантажувалися миттєво і ніколи не повертали 404.
 */
const toSvgDataUri = (svg) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;

export const GOODS_CONFIG = {
  sectionTitle: "Завдання 2: Галерея товарів (компонент GoodsCard + props)",
  currency: "грн",
  minRequiredCount: 6,
};

export const GOODS_ITEMS = [
  {
    id: "fruit-apple",
    name: "Яблуко",
    price: 25,
    unit: "за кг",
    image: toSvgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <path d="M80 44 Q82 26 92 20" fill="none" stroke="#6b4226" stroke-width="6" stroke-linecap="round"/>
        <path d="M82 36 Q106 20 118 36 Q100 50 82 36 Z" fill="#4caf50" stroke="#2e7d32" stroke-width="3"/>
        <path d="M80 48 C62 36 34 48 34 80 C34 116 56 140 74 140 C78 140 80 137 80 137 C80 137 82 140 86 140 C104 140 126 116 126 80 C126 48 98 36 80 48 Z" fill="#ef4444" stroke="#991b1b" stroke-width="4"/>
        <path d="M52 68 Q46 82 52 96" fill="none" stroke="#fecaca" stroke-width="5" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: "fruit-pear",
    name: "Груша",
    price: 38,
    unit: "за кг",
    image: toSvgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <path d="M80 34 Q82 20 90 16" fill="none" stroke="#6b4226" stroke-width="6" stroke-linecap="round"/>
        <path d="M82 30 Q104 16 114 32 Q98 44 82 30 Z" fill="#4caf50" stroke="#2e7d32" stroke-width="3"/>
        <path d="M80 34 C66 34 60 52 58 68 C54 84 40 94 42 114 C44 132 60 142 80 142 C100 142 116 132 118 114 C120 94 106 84 102 68 C100 52 94 34 80 34 Z" fill="#facc15" stroke="#a16207" stroke-width="4"/>
        <path d="M56 102 Q54 116 64 126" fill="none" stroke="#fef9c3" stroke-width="5" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: "fruit-grape",
    name: "Виноград",
    price: 65,
    unit: "за кг",
    image: toSvgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <path d="M80 44 L80 22 M80 28 Q96 20 106 28" fill="none" stroke="#6b4226" stroke-width="5" stroke-linecap="round"/>
        <path d="M78 36 Q54 22 46 38 Q62 50 78 36 Z" fill="#4caf50" stroke="#2e7d32" stroke-width="3"/>
        <g fill="#7e22ce" stroke="#4c1d95" stroke-width="3">
          <circle cx="50" cy="56" r="13"/>
          <circle cx="70" cy="56" r="13"/>
          <circle cx="90" cy="56" r="13"/>
          <circle cx="110" cy="56" r="13"/>
          <circle cx="60" cy="76" r="13"/>
          <circle cx="80" cy="76" r="13"/>
          <circle cx="100" cy="76" r="13"/>
          <circle cx="70" cy="96" r="13"/>
          <circle cx="90" cy="96" r="13"/>
          <circle cx="80" cy="116" r="13"/>
        </g>
        <g fill="#d8b4fe">
          <circle cx="46" cy="52" r="3"/>
          <circle cx="66" cy="52" r="3"/>
          <circle cx="86" cy="52" r="3"/>
          <circle cx="56" cy="72" r="3"/>
          <circle cx="76" cy="72" r="3"/>
          <circle cx="66" cy="92" r="3"/>
          <circle cx="76" cy="112" r="3"/>
        </g>
      </svg>
    `),
  },
  {
    id: "fruit-peach",
    name: "Персик",
    price: 54,
    unit: "за кг",
    image: toSvgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <path d="M80 42 Q82 26 90 20" fill="none" stroke="#6b4226" stroke-width="5" stroke-linecap="round"/>
        <path d="M82 34 Q106 18 116 34 Q100 48 82 34 Z" fill="#4caf50" stroke="#2e7d32" stroke-width="3"/>
        <path d="M80 44 C56 32 32 54 34 86 C36 116 62 138 80 142 C98 138 124 116 126 86 C128 54 104 32 80 44 Z" fill="#fb923c" stroke="#c2410c" stroke-width="4"/>
        <path d="M80 46 Q92 84 80 140" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
        <path d="M52 68 Q46 84 54 98" fill="none" stroke="#ffedd5" stroke-width="5" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: "fruit-orange",
    name: "Апельсин",
    price: 49,
    unit: "за кг",
    image: toSvgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <path d="M80 40 L80 24" fill="none" stroke="#6b4226" stroke-width="6" stroke-linecap="round"/>
        <path d="M82 32 Q108 18 118 36 Q100 48 82 32 Z" fill="#4caf50" stroke="#2e7d32" stroke-width="3"/>
        <circle cx="80" cy="88" r="48" fill="#f97316" stroke="#c2410c" stroke-width="4"/>
        <path d="M50 74 Q46 88 54 104" fill="none" stroke="#fed7aa" stroke-width="5" stroke-linecap="round"/>
        <g fill="#c2410c" opacity="0.45">
          <circle cx="98" cy="68" r="2.5"/>
          <circle cx="108" cy="84" r="2.5"/>
          <circle cx="94" cy="108" r="2.5"/>
          <circle cx="104" cy="100" r="2"/>
        </g>
      </svg>
    `),
  },
  {
    id: "fruit-strawberry",
    name: "Полуниця",
    price: 92,
    unit: "за кг",
    image: toSvgDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
        <path d="M80 48 C50 46 38 70 46 98 C54 124 68 140 80 142 C92 140 106 124 114 98 C122 70 110 46 80 48 Z" fill="#e11d48" stroke="#9f1239" stroke-width="4"/>
        <path d="M80 46 L52 36 L66 54 L80 48 L94 54 L108 36 Z" fill="#22c55e" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/>
        <path d="M80 42 L80 26" fill="none" stroke="#15803d" stroke-width="5" stroke-linecap="round"/>
        <g fill="#fde047">
          <ellipse cx="64" cy="72" rx="2.5" ry="4"/>
          <ellipse cx="80" cy="76" rx="2.5" ry="4"/>
          <ellipse cx="96" cy="72" rx="2.5" ry="4"/>
          <ellipse cx="60" cy="94" rx="2.5" ry="4"/>
          <ellipse cx="74" cy="98" rx="2.5" ry="4"/>
          <ellipse cx="88" cy="98" rx="2.5" ry="4"/>
          <ellipse cx="100" cy="94" rx="2.5" ry="4"/>
          <ellipse cx="72" cy="118" rx="2.5" ry="4"/>
          <ellipse cx="88" cy="118" rx="2.5" ry="4"/>
        </g>
      </svg>
    `),
  },
];
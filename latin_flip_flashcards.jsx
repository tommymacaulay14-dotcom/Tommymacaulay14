import { useState } from "react";
import { motion } from "framer-motion";

const cards = [
  { front: "Agricola", back: "farmer (m) — agricolae" },
  { front: "Aqua", back: "water (f) — aquae" },
  { front: "Femina", back: "woman (f) — feminae" },
  { front: "Fortūna", back: "fortune, chance (f) — fortūnae" },
  { front: "Gallia", back: "Gaul (f) — Galliae" },
  { front: "Insula", back: "island (f) — insulae" },
  { front: "Ītalia", back: "Italy (f) — Ītaliae" },
  { front: "Lingua", back: "tongue, language (f) — linguae" },
  { front: "Littera", back: "letter (f) — litterae" },
  { front: "Memoria", back: "memory (f) — memoriae" },
  { front: "Nātura", back: "nature (f) — nāturae" },
  { front: "Poēta", back: "poet (m) — poētae" },
  { front: "Provincia", back: "province (f) — prōvinciae" },
  { front: "Puella", back: "girl (f) — puellae" },
  { front: "Silva", back: "forest (f) — silvae" },
  { front: "Vīta", back: "life (f) — vītae" },
  { front: "Amīcitia", back: "friendship (f) — amīcitiae" },
  { front: "Patria", back: "country (f) — patriae" },
  { front: "Eurōpa", back: "Europe (f) — Eurōpae" },
  { front: "Germania", back: "Germany (f) — Germaniae" },
  { front: "Hispānia", back: "Spain (f) — Hispāniae" },
  { front: "Nauta", back: "sailor (m) — nautae" },
  { front: "Porta", back: "gate (f) — portae" },
  { front: "Rōma", back: "Rome (f) — Rōmae" },
  { front: "Terra", back: "earth, land (f) — terrae" },
  { front: "Tuba", back: "trumpet (f) — tubae" },
  { front: "Via", back: "road, way (f) — viae" },
  { front: "Vīlla", back: "farmhouse (f) — vīllae" },
  // Add more cards here as needed
];

export default function LatinFlashcards() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const next = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  const prev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 gap-6">
      <motion.div
        className="w-80 h-48 bg-white shadow-xl rounded-2xl flex items-center justify-center text-xl font-semibold cursor-pointer select-none text-center p-4"
        onClick={() => setFlipped(!flipped)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          style={{
            backfaceVisibility: "hidden",
            position: "absolute",
          }}
        >
          {cards[index].front}
        </div>
        <div
          style={{
            backfaceVisibility: "hidden",
            position: "absolute",
            transform: "rotateY(180deg)",
          }}
        >
          {cards[index].back}
        </div>
      </motion.div>

      <div className="flex gap-4">
        <button onClick={prev} className="px-4 py-2 bg-gray-200 rounded-xl shadow">Prev</button>
        <button onClick={next} className="px-4 py-2 bg-gray-200 rounded-xl shadow">Next</button>
      </div>
    </div>
  );
}

import { useState, useRef, useEffect } from "react";

export default function Calculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const chartRef = useRef(null);  // Chart resmi
  const arrowRef = useRef(null);  // Arrow oku

  // BMI hesapla
  function calculateBMI(h, w) {
    if (!h || !w) return null;
    const meters = h / 100;
    const value = w / (meters * meters);
    return value.toFixed(1);
  }

  // BMI değiştiğinde oku hareket ettir
  useEffect(() => {
    if (!bmi || !chartRef.current || !arrowRef.current) return;

    const chartWidth = chartRef.current.clientWidth;
    const arrowWidth = arrowRef.current.clientWidth;
    const sectionWidth = chartWidth / 5;

    let index = 0;
    if (bmi <= 18.5) index = 0;       // Underweight
    else if (bmi <= 24.9) index = 1;  // Normal
    else if (bmi <= 29.9) index = 2;  // Overweight
    else if (bmi <= 34.9) index = 3;  // Obese
    else index = 4;                   // Extreme Obese

    const leftPos = sectionWidth * index + sectionWidth / 2 - arrowWidth / 2;
    arrowRef.current.style.left = `${leftPos}px`;
  }, [bmi]);

  return (
    <section id="calculator" className="py-16">
      <div className="container mx-auto grid md:grid-cols-2 gap-10">
        
        {/* Form */}
        <div>
          <h2 className="text-blue-800 font-extrabold text-4xl mb-5">
            BMI Calculator
          </h2>
          <p class="text-gray-600 text-xl font-bold tracking-wider mb-10">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.
            </p>
            <p class="text-gray-600 text-xl font-bold tracking-wider mb-10">
            Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.
            </p>
            <div className="flex flex-col md:flex-row gap-4">
            <input
              type="number"
              placeholder="Your Height (cm)"
              value={height}
              onChange={(e) => {
                const newHeight = e.target.value;
                setHeight(newHeight);
                setBmi(calculateBMI(newHeight, weight));
              }}
              className="border px-4 py-2 rounded"
            />
            <input
              type="number"
              placeholder="Your Weight (kg)"
              value={weight}
              onChange={(e) => {
                const newWeight = e.target.value;
                setWeight(newWeight);
                setBmi(calculateBMI(height, newWeight));
              }}
              className="border px-4 py-2 rounded"
            />
          </div>
        </div>
        {/* Chart + Arrow */}
        <div className="relative flex flex-col items-center">
          {/* BMI Chart */}
            <img src="../image/bmi-index.jpg" className="w-full" alt="" ref={chartRef}/>
          {/* Arrow */}
            <div
            id="arrow"
            ref={arrowRef}
            className="absolute bottom-5 text-red-600 text-3xl transition-all duration-500 w-5 h-5"
          >
          </div>
          <p className="mt-4 text-xl font-semibold">
            Your BMI: {bmi || "—"}
          </p>
        </div>
      </div>
    </section>
  );
}

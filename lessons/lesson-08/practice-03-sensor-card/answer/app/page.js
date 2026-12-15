// 練習3 の模範解答: センサーのカードを並べるページ（URL は「/」）
// 授業中は開かないこと。詰まった人だけ講師の許可のもとで参照する。

import SensorCard from "./components/SensorCard";
import { sensorData } from "./sensor-data";

export default function Home() {
  return (
    <>
      <h1>センサーログ</h1>
      <p>記録の数: {sensorData.length} 件</p>

      {/* TODO 3 の 1 枚は、map で全部出せたので消した */}

      <div className="cards">
        {/* TODO 4: 配列の 1 行（row）を、カード 1 枚に変換する */}
        {sensorData.map((row) => (
          <SensorCard
            key={row.time_s}
            time={row.time_s}
            temperature={row.temperature_c}
            light={row.light}
          />
        ))}
      </div>
    </>
  );
}

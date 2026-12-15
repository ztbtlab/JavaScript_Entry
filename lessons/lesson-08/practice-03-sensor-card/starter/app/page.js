// 練習3: センサーのカードを並べるページ（URL は「/」）
// ゴール: sensor-data.js の 8 行分を、SensorCard のカード 8 枚にして並べる
//
// 進め方（この順で。1 つ書くたびに保存してブラウザを見る）:
//  1) components/SensorCard.js の TODO 1・2 を埋める
//  2) TODO 3: まずカードを 1 枚だけ手で置いて、ちゃんと出るか確かめる
//  3) TODO 4: map を使って、全部の行をカードにする
//  4) 全部出たら、TODO 3 の 1 枚は消す（同じカードが 2 回出てしまうので）
//
// ヒント:
//  - map は第3回で使った「配列の 1 つずつを変換して、新しい配列を作る」道具
//  - row.time_s のように、. でつなぐとオブジェクトの中身が取り出せる
//  - map で並べるときは、1 枚ずつ違う key を付ける（key={row.time_s} でよい）

// ここは最初から書いてある（触らなくてよい）--------------------
import SensorCard from "./components/SensorCard";
import { sensorData } from "./sensor-data";

export default function Home() {
  return (
    <>
      <h1>センサーログ</h1>
      <p>記録の数: {sensorData.length} 件</p>

      {/* TODO 3: ここにカードを 1 枚だけ置いてみる */}
      {/* 例: <SensorCard time={0} temperature={24.1} light={512} /> */}

      <div className="cards">
        {/* TODO 4: sensorData.map(...) で全部の行をカードにする */}
        {/* 形: {sensorData.map((row) => ( <SensorCard key={...} time={...} temperature={...} light={...} /> ))} */}
      </div>
    </>
  );
}

// ----- 余裕があれば拡張してみよう -----
// ・平均の温度を計算して、「記録の数」の下に出す（第6回の集計を思い出そう）
// ・filter を使って「明るさが 600 以上の記録だけ」カードにする（第3回）
// ・練習2 のように app/about/page.js を足して、トップからリンクでつなぐ

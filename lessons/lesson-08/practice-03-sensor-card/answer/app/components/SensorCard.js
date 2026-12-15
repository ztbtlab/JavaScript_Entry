// 練習3 の模範解答: SensorCard コンポーネント
// 授業中は開かないこと。詰まった人だけ講師の許可のもとで参照する。
//
// 使う側: <SensorCard time={0} temperature={24.1} light={512} />

// TODO 1: 受け取る props の名前を { } の中に並べる
export default function SensorCard({ time, temperature, light }) {
  // （発展）30℃ 以上なら赤いカードにする。必須ではない
  const className = temperature >= 30 ? "card hot" : "card";

  return (
    <div className={className}>
      {/* TODO 2: 受け取った値を波カッコで包んで出す */}
      <p className="card-time">{time} 秒</p>
      <p>温度: {temperature} ℃</p>
      <p>明るさ: {light}</p>
    </div>
  );
}

// SensorCard: センサーの記録 1 行分を、カード 1 枚にして見せる部品（コンポーネント）
//
// 使う側（page.js）では、こう書くとカードが 1 枚出る:
//   <SensorCard time={0} temperature={24.1} light={512} />
//
// time / temperature / light のように、タグに書いて渡す値を props（プロップス）という。
// 第3回の「関数の引数」と同じもの。受け取る側は、引数の { } の中に名前を並べる。
//
// 進め方:
//  1) TODO 1: 引数の { } の中に、受け取る名前を 3 つ並べる
//  2) TODO 2: return の中の「?」を、受け取った値に置きかえる
//
// ヒント:
//  - 名前の並べ方は { time, temperature, light }（カンマで区切る）
//  - JSX の中で JS の値を出すときは、波カッコで包む: {time}
//  - 関数の名前（SensorCard）は大文字で始める。小文字だと部品として使えない

// TODO 1: { } の中に time, temperature, light を並べる
export default function SensorCard({}) {
  return (
    <div className="card">
      {/* TODO 2: 3 つの「?」を {time} {temperature} {light} に置きかえる */}
      <p className="card-time">? 秒</p>
      <p>温度: ? ℃</p>
      <p>明るさ: ?</p>
    </div>
  );
}

// ----- 余裕があれば拡張してみよう -----
// ・温度が 30 以上のときだけ className を "card hot" にする（赤いカードになる）
//   ヒント: const className = temperature >= 30 ? "card hot" : "card";

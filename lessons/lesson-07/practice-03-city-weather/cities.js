// 都市の一覧（データ担当）。名前と緯度・経度だけを持つ。
// キー（nagoya など）は index.html の <option value="..."> とそろえる。
export const cities = {
  nagoya: { name: "名古屋", latitude: 35.18, longitude: 136.91 },
  tokyo: { name: "東京", latitude: 35.69, longitude: 139.69 },
  osaka: { name: "大阪", latitude: 34.69, longitude: 135.5 },
  sapporo: { name: "札幌", latitude: 43.06, longitude: 141.35 },
  naha: { name: "那覇", latitude: 26.21, longitude: 127.68 },
  // 練習用: 地球上にない緯度・経度。サーバーが「頼み方がおかしい（400）」と返す
  broken: { name: "（練習用）わざと失敗する", latitude: 999, longitude: 999 },
};

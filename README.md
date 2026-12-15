# JavaScript Entry

このリポジトリは、中学2年生向けに JavaScript を通じてエンジニア基礎スキルを育成するための教材置き場です。単に文法を覚えるだけでなく、手を動かしながら「作る・直す・共有する」の流れを学ぶことを目的にしています。

- 授業ページ（GitHub Pages）: <https://ztbtlab.github.io/JavaScript_Entry/>
- 講座の設計: [`CURRICULUM_DESIGN.md`](CURRICULUM_DESIGN.md)
- 各回の時間配分・練習・自主学習: [`docs/roadmap.md`](docs/roadmap.md)

## 授業一覧（全 10 回 / 1 回 2 時間）

| 回 | テーマ | 教材 |
|----|--------|------|
| 1 | JS 構文基礎 + ローカル Git | [`lessons/lesson-01`](lessons/lesson-01/) |
| 2 | ブラウザで動かす（DOM / イベント） | [`lessons/lesson-02`](lessons/lesson-02/) |
| 3 | 関数で整理する | [`lessons/lesson-03`](lessons/lesson-03/) |
| 4 | 状態を持つ UI | [`lessons/lesson-04`](lessons/lesson-04/) |
| 5 | モジュール分割と Pull Request | [`lessons/lesson-05`](lessons/lesson-05/) |
| 6 | Node.js 入門（Arduino のログを処理） | [`lessons/lesson-06`](lessons/lesson-06/) |
| 7 | Web の仕組みと外部 API | [`lessons/lesson-07`](lessons/lesson-07/) |
| 8 | Next.js 体験 | [`lessons/lesson-08`](lessons/lesson-08/) |
| 9 | AI で加速する | [`lessons/lesson-09`](lessons/lesson-09/) |
| 10 | 最終制作発表 | [`lessons/lesson-10`](lessons/lesson-10/) |

## 教材の形（どの回も同じ）

- `index.html` … 生徒が最初に開くハブページ
- `student-note.md` … 生徒用ノート（授業の要点と宿題）
- `slides/` … 授業スライド（講師用）
- `practice-0X-*/` … 練習。`main.js` などは穴あき（TODO）、`answer.js` / `answer/` は講師用の完成版
- 生徒は `answer.js` / `answer/` を直接開かないこと（講師の許可のもと、詰まった場合のみ参照）

## GitHub運用の基本

この講座では、以下の開発フローを基本とします。

1. Issue を作成して課題を明確化する（各回に親 Issue、練習ごとに子 Issue）
2. Branch を切って実装する（第5回からは `feature/lesson-0X-...-xx`。`xx` は講師が配る記号）
3. Pull Request（PR）を作成する
4. Review を受けて改善・マージする

このリポジトリは Public です。本名・学校名・住所、API キーなどの秘密はコミットしないでください。

## 開発テンプレ

開発テンプレートは以下に配置しています。

- `/template/web-basic`

## ライセンス

- 現時点: **検討中**

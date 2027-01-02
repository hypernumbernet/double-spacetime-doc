# Double Spacetime Doc (`double-spacetime-doc`)

二重時空理論プロジェクトのドキュメント側リポジトリです。サイト・教科書・旧草稿に加え、現行理論の**日本語論文**を `japanese-papers/` で管理します。英語論文と Lean 4 形式化は [`double-spacetime-theory`](https://github.com/hypernumbernet/double-spacetime-theory) にあり、本リポジトリとは独立に運用します（隣にクローンする必要はありません）。

## 構成

| パス | 内容 |
| --- | --- |
| `japanese-papers/` | 現行 DST の日本語論文（`.tex` / PDF） |
| `data/` | 日本語元素論文向けの CODATA / NIST / イオン化入力 |
| `scripts/emit_data.py` | 上記 `data/` から定数・イオン化表 TeX を生成 |
| `old-papers/` | 先行の未発表草稿（英語・日本語） |
| `site/` | 公開サイトの静的 HTML |
| `textbook/` | 教科書・シミュレータ原稿 |

## 日本語論文（`japanese-papers/`）

`.tex` はその場のまま編集します。中間ファイルは `japanese-papers/work/`（gitignore）、完成 PDF は `japanese-papers/pdf/` に出力されます。各ディレクトリの `latexmkrc` が `lualatex` と `aux_dir` / `out_dir` を指定します。

### 基礎・分野別

```bash
cd japanese-papers
latexmk -r latexmkrc double-spacetime-theory-ja.tex
# -> japanese-papers/pdf/double-spacetime-theory-ja.pdf
```

| ファイル | 内容 |
| --- | --- |
| `double-spacetime-theory-ja.tex` | 符号付き時間と地平なき重力の代数的存在論（基礎） |
| `dst-quantum-gravity-ja.tex` | 双対スピノル存在論、符号付き時間、地平なき多層重力 |
| `dst-galactic-rotation-ja.tex` | 暗黒物質なしの回転曲線、$S^3$ 対数図トルク、不規則銀河と逆転銀河 |
| `dst-cosmological-repulsion-ja.tex` | 正時間の枠角勾配、宇宙論的時間反転溝、コンパクト $S^3$ 中和 |
| `dst-electron-shell-ja.tex` | 符号付き静電力による球面溝、共有結合、金属結合、結晶 |
| `dst-arithmetic-tensor-geometry-ja.tex` | 数論的テンソル幾何学とDSTの関係的距離・非加法的射影・局所大域構造 |
| `dst-weak-interaction-ja.tex` | $\Cl(3,1)$ 両側加群のカイラリティ、線形 CPTP 弱チャンネル、コンパクト天体におけるニュートリノの観測的特徴 |
| `dst-antigravity-ja.tex` | 重力制御と電磁--重力結合、ノーゴー境界、線形 CPTP 散逸推力、定在円偏光ファラデー回転子、および $\mathrm{mod}\,2$ カイラルギャップ迂回 |

### 元素別

```bash
cd japanese-papers/atoms
latexmk -r latexmkrc dst-008oxygen-ja.tex
# -> japanese-papers/pdf/atoms/dst-008oxygen-ja.pdf
```

ファイル幹は `dst-00N<element>-ja` です（例：`dst-001hydrogen-ja` … `dst-081thallium-ja`）。定数とイオン化表は `atoms/common/` を `\input` します。

| 番号 | 元素 | 英語版（theory リポジトリ） |
| --- | --- | --- |
| 001–036 | H–Kr | [`papers/atoms/`](https://github.com/hypernumbernet/double-spacetime-theory/tree/main/papers/atoms) |
| 037–046 | Rb–Pd | 同上（日本語版は本リポジトリ `japanese-papers/atoms/`） |
| 047–051 | Ag–Sb | 同上 |
| 052–054 | Te–Xe | 同上 |
| 055–057 | Cs–La | 同上 |
| 058–064 | Ce–Gd | 同上 |
| 065–073 | Tb–Ta | 同上 |
| 074–076 | W–Os | 同上 |
| 077–081 | Ir–Tl | 同上 |

### データ生成

CODATA / NIST / イオン化の数値は本リポジトリの `data/` だけを編集します。生成 TeX は手で直さないでください。

```bash
python3 scripts/emit_data.py
python3 scripts/emit_data.py --check
```

## 開発メモ

- エディタは `.vscode/settings.json` / `.zed/settings.json` で LaTeX 中間ファイルと `japanese-papers/work/` を除外しています。
- LaTeX Workshop は各ディレクトリの `latexmkrc` を使う設定（`latexmk (latexmkrc)`）です。

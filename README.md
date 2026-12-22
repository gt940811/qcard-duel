# 題卡對決

用大四上期末考古題做的雙人對戰卡牌遊戲。每張卡是一題，出牌給對手作答，答錯扣血、答對反擊，一局三分鐘。

## 玩法
- **線上對戰：** 快速配對，或建立房間把 4 字房間碼給同學。兩台裝置透過 PeerJS 的免費公開服務找到彼此後直接連線。少數網路（部分學校 Wi-Fi、電信網路）會擋直連，連不上時改用挑戰碼。
- **挑戰碼對戰：** 打一副 12 張的牌拿到挑戰碼，傳給同學，他打同一副後比結果。不用連線。
- **對電腦、同一台雙人：** 自己練。

## 檔案
- `index.html` 遊戲本體
- `cards.json` 題庫（病理、藥理、組織、生理、臨診、內科、外科）
- `peerjs.min.js` PeerJS 1.5.4（MIT 授權，見 `LICENSE-peerjs`）

## 用 GitHub Pages 打開
1. Settings → General 最下方 Danger Zone → Change visibility → Public。
2. Settings → Pages → Build and deployment 的 Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾 `/ (root)`，按 Save。
3. 等一兩分鐘，網址是 https://gt940811.github.io/qcard-duel/

# 題卡對決

用大四上期末考古題做的雙人對戰卡牌遊戲。每張卡是一題，出牌給對手作答，答錯扣血、答對反擊，一局三分鐘。

## 玩法
- **線上對戰：** 快速配對，或建立房間把 4 字房間碼給同學。訊息同時經兩台免費公開 MQTT 伺服器（HiveMQ、EMQX）轉送，連得到哪台就用哪台（不用帳號），不需要手機直連；斷線會自動重連。公開伺服器上的訊息別人也收得到，所以暱稱不要放私人資料。
- **挑戰碼對戰：** 打一副 12 張的牌拿到挑戰碼，傳給同學，他打同一副後比結果。不用連線。
- **關卡模式：** 100 關打電腦，不限時，打到對手 0 血才過關，越後面越強（分 10 章，每章第 10 關是有專屬技能的頭目）。出牌前要先自己答那題蓄力，答對傷害 1.5 倍；答錯的題收進錯題本，可以打錯題關。
- **卡牌：** 攻擊、重擊、吸血、速攻、護盾、中毒、刪去法、換牌（挑戰碼只用前四種）。
- **同一台雙人：** 輪流拿手機對戰。

## 檔案
- `index.html` 遊戲本體
- `cards.json` 題庫（病理、藥理、組織、生理、臨診、內科、外科）
- `mqtt.min.js` MQTT.js 5.10.4（MIT 授權，見 `LICENSE-mqtt.md`）

## 用 GitHub Pages 打開
1. Settings → General 最下方 Danger Zone → Change visibility → Public。
2. Settings → Pages → Build and deployment 的 Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾 `/ (root)`，按 Save。
3. 等一兩分鐘，網址是 https://gt940811.github.io/qcard-duel/

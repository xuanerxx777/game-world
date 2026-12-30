[![Game World · 游戏设计、视觉创作与 VR 交互作品集](./docs/cover.jpg)](https://xuanerxx777.github.io/game-world/)

<p align="center"><strong>三款小游戏，一座 VR 活字工坊。</strong></p>
<p align="center"><a href="https://xuanerxx777.github.io/game-world/"><strong>打开作品集 ↗</strong></a>　·　<a href="https://xuanerxx777.github.io/game-world/#works">挑一个玩</a>　·　<a href="https://xuanerxx777.github.io/game-world/#album">翻开贴纸册</a></p>

做《小虎起跳》时，我一直在想，玩家按下「跳」之前，眼睛会看哪里？看小虎，看头顶的福球，还是看那根来回摆动的指针？

我从四件作品里各挑了一个动作，做成能在浏览器里玩的短演示。点 **玩法示意** 可以动手试，切到 **看原作** 就能翻看原作截图、实机照片和我的设计手记。

## 01　千年活字 · Movable Type

<p align="center">
  <a href="https://xuanerxx777.github.io/game-world/#vr"><img src="./assets/work/vr-yard.webp" width="49%" alt="千年活字 VR 实机画面，工坊外的院落"></a>
  <a href="https://xuanerxx777.github.io/game-world/#vr"><img src="./assets/work/vr-type.webp" width="49%" alt="VR 手柄的蓝色光线指向待选的汉字"></a>
</p>

这是我与印刷博物馆合作的 VR 毕业设计。我负责场景建模、游戏界面、玩法策划和 VR 交互流程。工坊里大多是木头和纸张的颜色，我把亮蓝色留给能选的字。举起手柄，视线就能顺着蓝光找到落点。

[试试选字 ↗](https://xuanerxx777.github.io/game-world/#vr)　点「选个字」，在三个字里找出带三点水的那个。选对后就能看到对应的 VR 实机画面，网页体验无需头显。

## 02 – 04　三款小游戏

<p align="center">
  <a href="https://xuanerxx777.github.io/game-world/#panda"><img src="./assets/work/panda-room.webp" width="37%" alt="熊猫家园原作，能摆放奖品的房间"></a>
  <a href="https://xuanerxx777.github.io/game-world/#tiger"><img src="./assets/work/tiger-go.webp" width="24%" alt="小虎起跳原作，小虎和头顶的彩球沿中线排列"></a>
  <a href="https://xuanerxx777.github.io/game-world/#dice"><img src="./assets/work/dice-board.webp" width="34%" alt="赶集跳格棋原作，俯视棋盘上的路线和宝箱"></a>
</p>

我负责这三款游戏的玩法策划、交互和视觉设计。点击原作截图，就能跳到对应的作品。

| 作品 | 动手试试 | 设计手记 |
| :--- | :--- | :--- |
| [熊猫家园](https://xuanerxx777.github.io/game-world/#panda)<br>Panda Home | 点「看看小猪」，拆开礼物，把小猪存钱罐放上桌。 | 我想让玩家下次回家时，还能看见上一局赢来的东西。于是，奖励成了房间里的一件摆设。 |
| [小虎起跳](https://xuanerxx777.github.io/game-world/#tiger)<br>Lucky Leap | 点「跳一下」，等指针进了绿色区域再起跳，碰一碰福球。 | 我把福球、小虎和刻度排在同一条线上，让玩家盯着指针时，余光也能看见目标。 |
| [赶集跳格棋](https://xuanerxx777.github.io/game-world/#dice)<br>Dice Run | 点「掷一次」，跟着棋子数格子。踩到后退格，还得倒着走几步。 | 从斜上方看棋盘，宝箱和整条路线都在视野里。骰子还没停，玩家就能先算一算自己差几步。 |

第一次打开一件作品，就会得到一张贴纸。回到首页点「随机看看」，会优先带你去还没收集的作品。进度保存在当前浏览器，集齐四张后，可以从[贴纸册](https://xuanerxx777.github.io/game-world/#album)直接重玩。

## 本地运行

下载并解压整个仓库，用浏览器打开 [index.html](./index.html) 即可。也可以在项目根目录运行 `python3 -m http.server 8000`，再打开 [localhost:8000](http://localhost:8000/)。

网页使用原生 HTML、CSS 和 JavaScript，无需安装前端依赖。[world.js](./world.js) 包含作品数据、四段交互和贴纸收集逻辑，[world.css](./world.css) 负责排版与动效。原作图片在 [assets/work](./assets/work/)，贴纸在 [assets/art](./assets/art/)。

字体使用 [Inter Tight](https://github.com/google/fonts/tree/main/ofl/intertight) 和 [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font)，许可证随[字体文件](./assets/fonts/)一同提供。

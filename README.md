<h1 align="center">
  <img src="docs/images/header.webp" alt="洛克王国世界 · 随机商店 — 148 套时装，895 件单品，每轮 5 张" width="100%">
</h1>

<p align="center"><a href="https://github.com/li0802/lkwg/raw/refs/heads/main/%E9%9A%8F%E6%9C%BA%E5%95%86%E5%BA%97-Web.zip"><strong>下载试玩</strong></a> · <a href="./发布/使用说明.md">抖音发布</a> · <a href="./docs/开发指南.md">开发指南</a> · <a href="./验收报告.md">验收报告</a></p>

**五张牌，先翻哪一张？** 点开牌背，看看藏着的是火神的翅膀，还是浪漫星愿的裙子。想换一批，随时点「刷新商店」，不用等五张全翻完。

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/desktop.webp">
  <img src="docs/images/flip.gif" width="100%" alt="随机商店演示。五张牌依次翻开，显示时装、部位和模拟价格，点击刷新后换为下一轮。">
</picture>

**现在就玩**　解压 [Web 离线包](https://github.com/li0802/lkwg/raw/refs/heads/main/%E9%9A%8F%E6%9C%BA%E5%95%86%E5%BA%97-Web.zip)，双击 `index.html`。已克隆仓库的话，直接打开 `web/index.html` 即可。无需登录，也不用安装开发工具。

| 操作 | 点选位置 | 快捷键 |
| --- | --- | --- |
| 翻牌 | 任意牌背 | <kbd>1</kbd> 至 <kbd>5</kbd> |
| 换牌 | 刷新商店 | <kbd>R</kbd> 或 <kbd>空格</kbd> |

## 从竖屏到横屏，还是同一轮

在抖音推荐流中，五张牌按**上三下二**排列。点刷新按钮右侧的全屏图标，五张牌就会横向排成一行。点右上角的 **×** 回到竖屏，刚翻过的牌仍然朝上。

<p align="center">
  <img width="17%" src="docs/images/portrait.webp" alt="抖音推荐流竖屏，右上角第三张牌已翻开">
  &nbsp;
  <img width="79%" src="docs/images/landscape.webp" alt="横屏详情页，同一轮第三张牌移到正中，仍为星光狮印象的鞋子">
</p>
<p align="center"><sub>抖音小站模拟器 ·「星光狮印象」从右上角移到正中间</sub></p>

## 每轮会抽到什么

开局先打乱全部 **895 件**单品，每轮发 5 件。连续玩 **179 轮**，每件单品恰好出现一次。重新洗牌时也会避开上一轮的 5 件。同一套装的不同部位可以同时出现。

<details>
<summary><strong>展开查看 12 类时装和单品数量</strong></summary>

| 鞋子 | 背包 | 袜子 | 手饰 |
| :---: | :---: | :---: | :---: |
| <img src="mobile/assets/items/487.png" width="74" alt="星光狮印象鞋子"><br>147 件 | <img src="mobile/assets/items/812.png" width="74" alt="雪影娃娃印象背包"><br>138 件 | <img src="mobile/assets/items/491.png" width="74" alt="星星眼印象袜子"><br>132 件 | <img src="mobile/assets/items/613.png" width="74" alt="火神印象手饰"><br>127 件 |
| **连衣** | **帽子** | **下装** | **上衣** |
| <img src="mobile/assets/items/687.png" width="74" alt="白金独角兽印象连衣"><br>86 件 | <img src="mobile/assets/items/51.png" width="74" alt="卡洛儿印象帽子"><br>84 件 | <img src="mobile/assets/items/228.png" width="74" alt="布灵布灵印象下装"><br>60 件 | <img src="mobile/assets/items/158.png" width="74" alt="夏纱海风上衣"><br>59 件 |
| **头饰** | **头套** | **玩偶服** | **面饰** |
| <img src="mobile/assets/items/488.png" width="74" alt="星星眼印象头饰"><br>53 件 | <img src="mobile/assets/items/39.png" width="74" alt="千棘盔印象头套"><br>6 件 | <img src="mobile/assets/items/439.png" width="74" alt="快乐的果实玩偶服"><br>2 件 | <img src="mobile/assets/items/858.png" width="74" alt="魔法学院校服面饰"><br>1 件 |

[148 套原图](./洛克王国女装单件图包/女装单件/) · [单件索引](./mobile/shared/catalog.js) · [抽取与价格规则](./mobile/shared/shop.js)

</details>

## 抖音小站资源包

在互动作品发布页选择 **电脑端 + 手机端**，再把两份 ZIP 分别放进对应的上传区。普通浏览器试玩用上方的 Web 离线包。

| 版本 | 资源包 | 封面 |
| --- | --- | --- |
| 手机 | [手机 ZIP · 12.65 MiB](https://github.com/li0802/lkwg/raw/refs/heads/main/%E5%8F%91%E5%B8%83/%E9%9A%8F%E6%9C%BA%E5%95%86%E5%BA%97-%E6%89%8B%E6%9C%BA%E7%AB%AF.zip) | [9∶16](./发布/手机封面.jpg) |
| 电脑 | [电脑 ZIP · 9.21 MiB](https://github.com/li0802/lkwg/raw/refs/heads/main/%E5%8F%91%E5%B8%83/%E9%9A%8F%E6%9C%BA%E5%95%86%E5%BA%97-%E7%94%B5%E8%84%91%E7%AB%AF.zip) | [16∶9](./发布/电脑封面.jpg) |

手机端已在抖音小站模拟器中完成横竖屏切换、翻牌和刷新测试。电脑端已验证键鼠和窗口缩放。发布前建议用抖音 App 扫码做一次真机预览。

---

本项目是《洛克王国世界》的非官方时装翻牌模拟。卡色和价格仅供演示，不涉及支付或游戏内物品发放。服饰插图来自哔哩哔哩 Wiki 的《洛克王国世界》时装图鉴，字体为 [Noto Sans SC 子集](./mobile/fonts/OFL-NotoSansSC.txt)。素材权利归各自权利人所有。

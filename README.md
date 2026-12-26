# 皮卡时装 · 随机商店

基于仓库中的商店界面素材与女装单件图制作的静态 Web 演示。五张卡片免费翻开，使用体验星币购买，收藏和余额保存在浏览器本地；5 小时 26 分钟后自动换货，也可手动刷新。体验币不涉及真实支付。

在仓库目录运行 `python3 -m http.server 8000`，访问 `http://localhost:8000/`。网页使用 ES modules 和 `fetch`，不能直接以 `file://` 打开。测试逻辑：`node --test store.test.mjs`。

商品目录由仓库的 895 张服饰图片生成。要更新目录，运行：

```sh
python3 - <<'PY'
import json
from pathlib import Path
root = Path('.')
items = [{'name': p.stem, 'set': p.parent.name, 'kind': p.stem.split('-', 1)[0], 'image': p.as_posix()}
         for p in sorted((root / '洛克王国女装单件图包/女装单件').glob('*/*.png'))]
(root / 'catalog.json').write_text(json.dumps(items, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
PY
```

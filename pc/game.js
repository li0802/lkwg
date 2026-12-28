(() => {
  // mobile/shared/catalog.js
  var catalog = [
    ["头套", "乌拉塔印象"],
    ["手饰", "乌拉塔印象"],
    ["背包", "乌拉塔印象"],
    ["袜子", "乌拉塔印象"],
    ["连衣", "乌拉塔印象"],
    ["鞋子", "乌拉塔印象"],
    ["上衣", "乘风远航"],
    ["下装", "乘风远航"],
    ["手饰", "乘风远航"],
    ["袜子", "乘风远航"],
    ["鞋子", "乘风远航"],
    ["帽子", "九幽菇印象"],
    ["手饰", "九幽菇印象"],
    ["背包", "九幽菇印象"],
    ["袜子", "九幽菇印象"],
    ["连衣", "九幽菇印象"],
    ["鞋子", "九幽菇印象"],
    ["帽子", "仪典学分院服"],
    ["背包", "仪典学分院服"],
    ["连衣", "仪典学分院服"],
    ["鞋子", "仪典学分院服"],
    ["头饰", "克莱因龙印象"],
    ["手饰", "克莱因龙印象"],
    ["背包", "克莱因龙印象"],
    ["袜子", "克莱因龙印象"],
    ["连衣", "克莱因龙印象"],
    ["鞋子", "克莱因龙印象"],
    ["上衣", "凛冬革风"],
    ["下装", "凛冬革风"],
    ["帽子", "凛冬革风"],
    ["背包", "凛冬革风"],
    ["袜子", "凛冬革风"],
    ["鞋子", "凛冬革风"],
    ["头饰", "刨雪鹅印象"],
    ["手饰", "刨雪鹅印象"],
    ["背包", "刨雪鹅印象"],
    ["袜子", "刨雪鹅印象"],
    ["连衣", "刨雪鹅印象"],
    ["鞋子", "刨雪鹅印象"],
    ["头套", "千棘盔印象"],
    ["手饰", "千棘盔印象"],
    ["背包", "千棘盔印象"],
    ["袜子", "千棘盔印象"],
    ["连衣", "千棘盔印象"],
    ["鞋子", "千棘盔印象"],
    ["头饰", "卡拉波斯印象"],
    ["手饰", "卡拉波斯印象"],
    ["背包", "卡拉波斯印象"],
    ["袜子", "卡拉波斯印象"],
    ["连衣", "卡拉波斯印象"],
    ["鞋子", "卡拉波斯印象"],
    ["帽子", "卡洛儿印象"],
    ["手饰", "卡洛儿印象"],
    ["背包", "卡洛儿印象"],
    ["袜子", "卡洛儿印象"],
    ["连衣", "卡洛儿印象"],
    ["鞋子", "卡洛儿印象"],
    ["上衣", "卡瓦重印象"],
    ["下装", "卡瓦重印象"],
    ["头饰", "卡瓦重印象"],
    ["手饰", "卡瓦重印象"],
    ["背包", "卡瓦重印象"],
    ["袜子", "卡瓦重印象"],
    ["鞋子", "卡瓦重印象"],
    ["上衣", "卷胡巨獭印象"],
    ["下装", "卷胡巨獭印象"],
    ["头饰", "卷胡巨獭印象"],
    ["手饰", "卷胡巨獭印象"],
    ["背包", "卷胡巨獭印象"],
    ["袜子", "卷胡巨獭印象"],
    ["鞋子", "卷胡巨獭印象"],
    ["帽子", "厉毒修萝印象"],
    ["手饰", "厉毒修萝印象"],
    ["背包", "厉毒修萝印象"],
    ["袜子", "厉毒修萝印象"],
    ["连衣", "厉毒修萝印象"],
    ["鞋子", "厉毒修萝印象"],
    ["头饰", "友爱星飞印象"],
    ["手饰", "友爱星飞印象"],
    ["背包", "友爱星飞印象"],
    ["袜子", "友爱星飞印象"],
    ["连衣", "友爱星飞印象"],
    ["鞋子", "友爱星飞印象"],
    ["上衣", "反叛的水手"],
    ["下装", "反叛的水手"],
    ["头饰", "反叛的水手"],
    ["手饰", "反叛的水手"],
    ["背包", "反叛的水手"],
    ["鞋子", "反叛的水手"],
    ["上衣", "古卷匣魔像印象"],
    ["下装", "古卷匣魔像印象"],
    ["帽子", "古卷匣魔像印象"],
    ["手饰", "古卷匣魔像印象"],
    ["背包", "古卷匣魔像印象"],
    ["袜子", "古卷匣魔像印象"],
    ["鞋子", "古卷匣魔像印象"],
    ["上衣", "古卷执政官印象"],
    ["下装", "古卷执政官印象"],
    ["头饰", "古卷执政官印象"],
    ["手饰", "古卷执政官印象"],
    ["背包", "古卷执政官印象"],
    ["袜子", "古卷执政官印象"],
    ["鞋子", "古卷执政官印象"],
    ["上衣", "叮叮恶魔印象"],
    ["下装", "叮叮恶魔印象"],
    ["头饰", "叮叮恶魔印象"],
    ["手饰", "叮叮恶魔印象"],
    ["背包", "叮叮恶魔印象"],
    ["袜子", "叮叮恶魔印象"],
    ["鞋子", "叮叮恶魔印象"],
    ["上衣", "咕德帽帽印象"],
    ["下装", "咕德帽帽印象"],
    ["头饰", "咕德帽帽印象"],
    ["手饰", "咕德帽帽印象"],
    ["背包", "咕德帽帽印象"],
    ["袜子", "咕德帽帽印象"],
    ["鞋子", "咕德帽帽印象"],
    ["上衣", "唱诗班礼赞"],
    ["下装", "唱诗班礼赞"],
    ["帽子", "唱诗班礼赞"],
    ["背包", "唱诗班礼赞"],
    ["鞋子", "唱诗班礼赞"],
    ["帽子", "嘟嘟锅印象"],
    ["手饰", "嘟嘟锅印象"],
    ["背包", "嘟嘟锅印象"],
    ["袜子", "嘟嘟锅印象"],
    ["连衣", "嘟嘟锅印象"],
    ["鞋子", "嘟嘟锅印象"],
    ["上衣", "圆号鱼印象"],
    ["下装", "圆号鱼印象"],
    ["帽子", "圆号鱼印象"],
    ["手饰", "圆号鱼印象"],
    ["背包", "圆号鱼印象"],
    ["袜子", "圆号鱼印象"],
    ["鞋子", "圆号鱼印象"],
    ["帽子", "圆环鲸羽印象"],
    ["手饰", "圆环鲸羽印象"],
    ["背包", "圆环鲸羽印象"],
    ["袜子", "圆环鲸羽印象"],
    ["连衣", "圆环鲸羽印象"],
    ["鞋子", "圆环鲸羽印象"],
    ["帽子", "圣代甜甜印象"],
    ["手饰", "圣代甜甜印象"],
    ["背包", "圣代甜甜印象"],
    ["袜子", "圣代甜甜印象"],
    ["连衣", "圣代甜甜印象"],
    ["鞋子", "圣代甜甜印象"],
    ["上衣", "夏日暖阳"],
    ["下装", "夏日暖阳"],
    ["帽子", "夏日暖阳"],
    ["手饰", "夏日暖阳"],
    ["背包", "夏日暖阳"],
    ["鞋子", "夏日暖阳"],
    ["上衣", "夏纱浅池"],
    ["下装", "夏纱浅池"],
    ["帽子", "夏纱浅池"],
    ["背包", "夏纱浅池"],
    ["鞋子", "夏纱浅池"],
    ["上衣", "夏纱海风"],
    ["下装", "夏纱海风"],
    ["帽子", "夏纱海风"],
    ["背包", "夏纱海风"],
    ["鞋子", "夏纱海风"],
    ["上衣", "夏纱薄荷"],
    ["下装", "夏纱薄荷"],
    ["帽子", "夏纱薄荷"],
    ["背包", "夏纱薄荷"],
    ["鞋子", "夏纱薄荷"],
    ["上衣", "奇丽花印象"],
    ["下装", "奇丽花印象"],
    ["帽子", "奇丽花印象"],
    ["手饰", "奇丽花印象"],
    ["背包", "奇丽花印象"],
    ["袜子", "奇丽花印象"],
    ["鞋子", "奇丽花印象"],
    ["上衣", "松果的追忆"],
    ["下装", "松果的追忆"],
    ["头饰", "松果的追忆"],
    ["手饰", "松果的追忆"],
    ["背包", "松果的追忆"],
    ["袜子", "松果的追忆"],
    ["鞋子", "松果的追忆"],
    ["帽子", "宁静星愿"],
    ["手饰", "宁静星愿"],
    ["背包", "宁静星愿"],
    ["袜子", "宁静星愿"],
    ["连衣", "宁静星愿"],
    ["鞋子", "宁静星愿"],
    ["头饰", "寂灭骨龙印象"],
    ["手饰", "寂灭骨龙印象"],
    ["背包", "寂灭骨龙印象"],
    ["袜子", "寂灭骨龙印象"],
    ["连衣", "寂灭骨龙印象"],
    ["鞋子", "寂灭骨龙印象"],
    ["上衣", "小丑公爵印象"],
    ["下装", "小丑公爵印象"],
    ["帽子", "小丑公爵印象"],
    ["手饰", "小丑公爵印象"],
    ["背包", "小丑公爵印象"],
    ["袜子", "小丑公爵印象"],
    ["鞋子", "小丑公爵印象"],
    ["头饰", "小皮球印象"],
    ["手饰", "小皮球印象"],
    ["背包", "小皮球印象"],
    ["袜子", "小皮球印象"],
    ["连衣", "小皮球印象"],
    ["鞋子", "小皮球印象"],
    ["帽子", "岚鸟印象"],
    ["手饰", "岚鸟印象"],
    ["背包", "岚鸟印象"],
    ["袜子", "岚鸟印象"],
    ["连衣", "岚鸟印象"],
    ["鞋子", "岚鸟印象"],
    ["上衣", "巨灵石印象"],
    ["下装", "巨灵石印象"],
    ["头饰", "巨灵石印象"],
    ["手饰", "巨灵石印象"],
    ["背包", "巨灵石印象"],
    ["袜子", "巨灵石印象"],
    ["鞋子", "巨灵石印象"],
    ["上衣", "巨鼓象印象"],
    ["下装", "巨鼓象印象"],
    ["头饰", "巨鼓象印象"],
    ["手饰", "巨鼓象印象"],
    ["背包", "巨鼓象印象"],
    ["袜子", "巨鼓象印象"],
    ["鞋子", "巨鼓象印象"],
    ["上衣", "布灵布灵印象"],
    ["下装", "布灵布灵印象"],
    ["帽子", "布灵布灵印象"],
    ["手饰", "布灵布灵印象"],
    ["背包", "布灵布灵印象"],
    ["袜子", "布灵布灵印象"],
    ["鞋子", "布灵布灵印象"],
    ["帽子", "幻影灵菇印象"],
    ["手饰", "幻影灵菇印象"],
    ["背包", "幻影灵菇印象"],
    ["袜子", "幻影灵菇印象"],
    ["连衣", "幻影灵菇印象"],
    ["鞋子", "幻影灵菇印象"],
    ["帽子", "幽冥眼印象"],
    ["手饰", "幽冥眼印象"],
    ["背包", "幽冥眼印象"],
    ["袜子", "幽冥眼印象"],
    ["连衣", "幽冥眼印象"],
    ["鞋子", "幽冥眼印象"],
    ["头饰", "异色刨雪鹅印象"],
    ["手饰", "异色刨雪鹅印象"],
    ["背包", "异色刨雪鹅印象"],
    ["袜子", "异色刨雪鹅印象"],
    ["连衣", "异色刨雪鹅印象"],
    ["鞋子", "异色刨雪鹅印象"],
    ["头套", "异色千棘盔"],
    ["手饰", "异色千棘盔"],
    ["背包", "异色千棘盔"],
    ["袜子", "异色千棘盔"],
    ["连衣", "异色千棘盔"],
    ["鞋子", "异色千棘盔"],
    ["头饰", "异色卡拉波斯印象"],
    ["手饰", "异色卡拉波斯印象"],
    ["背包", "异色卡拉波斯印象"],
    ["袜子", "异色卡拉波斯印象"],
    ["连衣", "异色卡拉波斯印象"],
    ["鞋子", "异色卡拉波斯印象"],
    ["上衣", "异色叮叮恶魔印象"],
    ["下装", "异色叮叮恶魔印象"],
    ["头饰", "异色叮叮恶魔印象"],
    ["手饰", "异色叮叮恶魔印象"],
    ["背包", "异色叮叮恶魔印象"],
    ["袜子", "异色叮叮恶魔印象"],
    ["鞋子", "异色叮叮恶魔印象"],
    ["上衣", "异色咕德帽帽印象"],
    ["下装", "异色咕德帽帽印象"],
    ["头饰", "异色咕德帽帽印象"],
    ["手饰", "异色咕德帽帽印象"],
    ["背包", "异色咕德帽帽印象"],
    ["袜子", "异色咕德帽帽印象"],
    ["鞋子", "异色咕德帽帽印象"],
    ["帽子", "异色嘟嘟锅印象"],
    ["手饰", "异色嘟嘟锅印象"],
    ["背包", "异色嘟嘟锅印象"],
    ["袜子", "异色嘟嘟锅印象"],
    ["连衣", "异色嘟嘟锅印象"],
    ["鞋子", "异色嘟嘟锅印象"],
    ["帽子", "异色圆环鲸羽印象"],
    ["手饰", "异色圆环鲸羽印象"],
    ["背包", "异色圆环鲸羽印象"],
    ["袜子", "异色圆环鲸羽印象"],
    ["连衣", "异色圆环鲸羽印象"],
    ["鞋子", "异色圆环鲸羽印象"],
    ["上衣", "异色奇丽花印象"],
    ["下装", "异色奇丽花印象"],
    ["帽子", "异色奇丽花印象"],
    ["手饰", "异色奇丽花印象"],
    ["背包", "异色奇丽花印象"],
    ["袜子", "异色奇丽花印象"],
    ["鞋子", "异色奇丽花印象"],
    ["上衣", "异色小丑公爵印象"],
    ["下装", "异色小丑公爵印象"],
    ["帽子", "异色小丑公爵印象"],
    ["手饰", "异色小丑公爵印象"],
    ["背包", "异色小丑公爵印象"],
    ["袜子", "异色小丑公爵印象"],
    ["鞋子", "异色小丑公爵印象"],
    ["头饰", "异色小皮球印象"],
    ["手饰", "异色小皮球印象"],
    ["背包", "异色小皮球印象"],
    ["袜子", "异色小皮球印象"],
    ["连衣", "异色小皮球印象"],
    ["鞋子", "异色小皮球印象"],
    ["上衣", "异色巨鼓象印象"],
    ["下装", "异色巨鼓象印象"],
    ["头饰", "异色巨鼓象印象"],
    ["手饰", "异色巨鼓象印象"],
    ["背包", "异色巨鼓象印象"],
    ["袜子", "异色巨鼓象印象"],
    ["鞋子", "异色巨鼓象印象"],
    ["上衣", "异色布灵布灵印象"],
    ["下装", "异色布灵布灵印象"],
    ["帽子", "异色布灵布灵印象"],
    ["手饰", "异色布灵布灵印象"],
    ["背包", "异色布灵布灵印象"],
    ["袜子", "异色布灵布灵印象"],
    ["鞋子", "异色布灵布灵印象"],
    ["帽子", "异色幻影灵菇印象"],
    ["手饰", "异色幻影灵菇印象"],
    ["背包", "异色幻影灵菇印象"],
    ["袜子", "异色幻影灵菇印象"],
    ["连衣", "异色幻影灵菇印象"],
    ["鞋子", "异色幻影灵菇印象"],
    ["上衣", "异色影子剪纸印象"],
    ["下装", "异色影子剪纸印象"],
    ["帽子", "异色影子剪纸印象"],
    ["手饰", "异色影子剪纸印象"],
    ["背包", "异色影子剪纸印象"],
    ["袜子", "异色影子剪纸印象"],
    ["鞋子", "异色影子剪纸印象"],
    ["头饰", "异色星星眼印象"],
    ["手饰", "异色星星眼印象"],
    ["背包", "异色星星眼印象"],
    ["袜子", "异色星星眼印象"],
    ["连衣", "异色星星眼印象"],
    ["鞋子", "异色星星眼印象"],
    ["头套", "异色智辉章脑印象"],
    ["手饰", "异色智辉章脑印象"],
    ["背包", "异色智辉章脑印象"],
    ["袜子", "异色智辉章脑印象"],
    ["连衣", "异色智辉章脑印象"],
    ["鞋子", "异色智辉章脑印象"],
    ["头饰", "异色朔夜伊芙"],
    ["手饰", "异色朔夜伊芙"],
    ["背包", "异色朔夜伊芙"],
    ["袜子", "异色朔夜伊芙"],
    ["连衣", "异色朔夜伊芙"],
    ["鞋子", "异色朔夜伊芙"],
    ["上衣", "异色沙咔蟹印象"],
    ["下装", "异色沙咔蟹印象"],
    ["帽子", "异色沙咔蟹印象"],
    ["手饰", "异色沙咔蟹印象"],
    ["背包", "异色沙咔蟹印象"],
    ["袜子", "异色沙咔蟹印象"],
    ["鞋子", "异色沙咔蟹印象"],
    ["头饰", "异色测风蝉印象"],
    ["手饰", "异色测风蝉印象"],
    ["背包", "异色测风蝉印象"],
    ["袜子", "异色测风蝉印象"],
    ["连衣", "异色测风蝉印象"],
    ["鞋子", "异色测风蝉印象"],
    ["上衣", "异色烟花伯爵印象"],
    ["下装", "异色烟花伯爵印象"],
    ["头饰", "异色烟花伯爵印象"],
    ["手饰", "异色烟花伯爵印象"],
    ["背包", "异色烟花伯爵印象"],
    ["袜子", "异色烟花伯爵印象"],
    ["鞋子", "异色烟花伯爵印象"],
    ["帽子", "异色獠牙猪"],
    ["手饰", "异色獠牙猪"],
    ["背包", "异色獠牙猪"],
    ["袜子", "异色獠牙猪"],
    ["连衣", "异色獠牙猪"],
    ["鞋子", "异色獠牙猪"],
    ["帽子", "异色玳塔印象"],
    ["手饰", "异色玳塔印象"],
    ["背包", "异色玳塔印象"],
    ["袜子", "异色玳塔印象"],
    ["连衣", "异色玳塔印象"],
    ["鞋子", "异色玳塔印象"],
    ["头饰", "异色白金独角兽印象"],
    ["手饰", "异色白金独角兽印象"],
    ["背包", "异色白金独角兽印象"],
    ["袜子", "异色白金独角兽印象"],
    ["连衣", "异色白金独角兽印象"],
    ["鞋子", "异色白金独角兽印象"],
    ["头饰", "异色红绒十字"],
    ["手饰", "异色红绒十字"],
    ["背包", "异色红绒十字"],
    ["袜子", "异色红绒十字"],
    ["连衣", "异色红绒十字"],
    ["鞋子", "异色红绒十字"],
    ["头饰", "异色花衣蝶"],
    ["手饰", "异色花衣蝶"],
    ["背包", "异色花衣蝶"],
    ["袜子", "异色花衣蝶"],
    ["连衣", "异色花衣蝶"],
    ["鞋子", "异色花衣蝶"],
    ["帽子", "异色雪影娃娃"],
    ["手饰", "异色雪影娃娃"],
    ["背包", "异色雪影娃娃"],
    ["袜子", "异色雪影娃娃"],
    ["连衣", "异色雪影娃娃"],
    ["鞋子", "异色雪影娃娃"],
    ["上衣", "异色霹雳迪迪印象"],
    ["下装", "异色霹雳迪迪印象"],
    ["帽子", "异色霹雳迪迪印象"],
    ["手饰", "异色霹雳迪迪印象"],
    ["背包", "异色霹雳迪迪印象"],
    ["袜子", "异色霹雳迪迪印象"],
    ["鞋子", "异色霹雳迪迪印象"],
    ["上衣", "异色高脚鹬"],
    ["下装", "异色高脚鹬"],
    ["帽子", "异色高脚鹬"],
    ["手饰", "异色高脚鹬"],
    ["背包", "异色高脚鹬"],
    ["袜子", "异色高脚鹬"],
    ["鞋子", "异色高脚鹬"],
    ["头饰", "异色黑猫巫师印象"],
    ["手饰", "异色黑猫巫师印象"],
    ["背包", "异色黑猫巫师印象"],
    ["袜子", "异色黑猫巫师印象"],
    ["连衣", "异色黑猫巫师印象"],
    ["鞋子", "异色黑猫巫师印象"],
    ["上衣", "影子剪纸印象"],
    ["下装", "影子剪纸印象"],
    ["帽子", "影子剪纸印象"],
    ["手饰", "影子剪纸印象"],
    ["背包", "影子剪纸印象"],
    ["袜子", "影子剪纸印象"],
    ["鞋子", "影子剪纸印象"],
    ["手饰", "快乐的果实"],
    ["玩偶服", "快乐的果实"],
    ["鞋子", "快乐的果实"],
    ["帽子", "怖哭菇印象"],
    ["手饰", "怖哭菇印象"],
    ["背包", "怖哭菇印象"],
    ["袜子", "怖哭菇印象"],
    ["连衣", "怖哭菇印象"],
    ["鞋子", "怖哭菇印象"],
    ["帽子", "战斗学分院服"],
    ["背包", "战斗学分院服"],
    ["连衣", "战斗学分院服"],
    ["鞋子", "战斗学分院服"],
    ["上衣", "扬帆远航"],
    ["下装", "扬帆远航"],
    ["手饰", "扬帆远航"],
    ["袜子", "扬帆远航"],
    ["鞋子", "扬帆远航"],
    ["帽子", "捕尘长绒印象"],
    ["手饰", "捕尘长绒印象"],
    ["背包", "捕尘长绒印象"],
    ["袜子", "捕尘长绒印象"],
    ["连衣", "捕尘长绒印象"],
    ["鞋子", "捕尘长绒印象"],
    ["上衣", "旧日的追忆"],
    ["下装", "旧日的追忆"],
    ["头饰", "旧日的追忆"],
    ["手饰", "旧日的追忆"],
    ["背包", "旧日的追忆"],
    ["袜子", "旧日的追忆"],
    ["鞋子", "旧日的追忆"],
    ["下装", "旧日的回忆"],
    ["帽子", "明朗星愿"],
    ["手饰", "明朗星愿"],
    ["背包", "明朗星愿"],
    ["袜子", "明朗星愿"],
    ["连衣", "明朗星愿"],
    ["鞋子", "明朗星愿"],
    ["帽子", "星云旅者印象"],
    ["手饰", "星云旅者印象"],
    ["背包", "星云旅者印象"],
    ["袜子", "星云旅者印象"],
    ["连衣", "星云旅者印象"],
    ["鞋子", "星云旅者印象"],
    ["帽子", "星光狮印象"],
    ["手饰", "星光狮印象"],
    ["背包", "星光狮印象"],
    ["袜子", "星光狮印象"],
    ["连衣", "星光狮印象"],
    ["鞋子", "星光狮印象"],
    ["头饰", "星星眼印象"],
    ["手饰", "星星眼印象"],
    ["背包", "星星眼印象"],
    ["袜子", "星星眼印象"],
    ["连衣", "星星眼印象"],
    ["鞋子", "星星眼印象"],
    ["上衣", "晴午革风"],
    ["下装", "晴午革风"],
    ["帽子", "晴午革风"],
    ["背包", "晴午革风"],
    ["袜子", "晴午革风"],
    ["鞋子", "晴午革风"],
    ["上衣", "晶石蜗印象"],
    ["下装", "晶石蜗印象"],
    ["帽子", "晶石蜗印象"],
    ["手饰", "晶石蜗印象"],
    ["背包", "晶石蜗印象"],
    ["袜子", "晶石蜗印象"],
    ["鞋子", "晶石蜗印象"],
    ["头套", "智辉章脑印象"],
    ["手饰", "智辉章脑印象"],
    ["背包", "智辉章脑印象"],
    ["袜子", "智辉章脑印象"],
    ["连衣", "智辉章脑印象"],
    ["鞋子", "智辉章脑印象"],
    ["上衣", "晴空的追忆"],
    ["下装", "晴空的追忆"],
    ["头饰", "晴空的追忆"],
    ["手饰", "晴空的追忆"],
    ["背包", "晴空的追忆"],
    ["袜子", "晴空的追忆"],
    ["鞋子", "晴空的追忆"],
    ["头饰", "朔夜伊芙印象"],
    ["手饰", "朔夜伊芙印象"],
    ["背包", "朔夜伊芙印象"],
    ["袜子", "朔夜伊芙印象"],
    ["连衣", "朔夜伊芙印象"],
    ["鞋子", "朔夜伊芙印象"],
    ["上衣", "柿红革风"],
    ["下装", "柿红革风"],
    ["帽子", "柿红革风"],
    ["背包", "柿红革风"],
    ["袜子", "柿红革风"],
    ["鞋子", "柿红革风"],
    ["帽子", "梦悠悠印象"],
    ["手饰", "梦悠悠印象"],
    ["背包", "梦悠悠印象"],
    ["袜子", "梦悠悠印象"],
    ["连衣", "梦悠悠印象"],
    ["鞋子", "梦悠悠印象"],
    ["上衣", "棕榈回音"],
    ["下装", "棕榈回音"],
    ["帽子", "棕榈回音"],
    ["袜子", "棕榈回音"],
    ["鞋子", "棕榈回音"],
    ["头饰", "水灵印象"],
    ["手饰", "水灵印象"],
    ["背包", "水灵印象"],
    ["袜子", "水灵印象"],
    ["连衣", "水灵印象"],
    ["鞋子", "水灵印象"],
    ["上衣", "沙咔蟹印象"],
    ["下装", "沙咔蟹印象"],
    ["帽子", "沙咔蟹印象"],
    ["手饰", "沙咔蟹印象"],
    ["背包", "沙咔蟹印象"],
    ["袜子", "沙咔蟹印象"],
    ["鞋子", "沙咔蟹印象"],
    ["帽子", "流浪鼠印象"],
    ["手饰", "流浪鼠印象"],
    ["背包", "流浪鼠印象"],
    ["袜子", "流浪鼠印象"],
    ["连衣", "流浪鼠印象"],
    ["鞋子", "流浪鼠印象"],
    ["头饰", "测风蝉印象"],
    ["手饰", "测风蝉印象"],
    ["背包", "测风蝉印象"],
    ["袜子", "测风蝉印象"],
    ["连衣", "测风蝉印象"],
    ["鞋子", "测风蝉印象"],
    ["帽子", "浪漫星愿"],
    ["手饰", "浪漫星愿"],
    ["背包", "浪漫星愿"],
    ["袜子", "浪漫星愿"],
    ["连衣", "浪漫星愿"],
    ["鞋子", "浪漫星愿"],
    ["上衣", "新芽的追忆"],
    ["下装", "新芽的追忆"],
    ["头饰", "新芽的追忆"],
    ["手饰", "新芽的追忆"],
    ["背包", "新芽的追忆"],
    ["袜子", "新芽的追忆"],
    ["鞋子", "新芽的追忆"],
    ["帽子", "海豹船长印象"],
    ["手饰", "海豹船长印象"],
    ["背包", "海豹船长印象"],
    ["袜子", "海豹船长印象"],
    ["连衣", "海豹船长印象"],
    ["鞋子", "海豹船长印象"],
    ["上衣", "海风回音"],
    ["下装", "海风回音"],
    ["帽子", "海风回音"],
    ["袜子", "海风回音"],
    ["鞋子", "海风回音"],
    ["上衣", "混乱鱿彩印象"],
    ["下装", "混乱鱿彩印象"],
    ["帽子", "混乱鱿彩印象"],
    ["手饰", "混乱鱿彩印象"],
    ["背包", "混乱鱿彩印象"],
    ["袜子", "混乱鱿彩印象"],
    ["鞋子", "混乱鱿彩印象"],
    ["帽子", "溯源钟印象"],
    ["手饰", "溯源钟印象"],
    ["背包", "溯源钟印象"],
    ["袜子", "溯源钟印象"],
    ["连衣", "溯源钟印象"],
    ["鞋子", "溯源钟印象"],
    ["上衣", "正红的追忆"],
    ["下装", "正红的追忆"],
    ["头饰", "正红的追忆"],
    ["手饰", "正红的追忆"],
    ["背包", "正红的追忆"],
    ["袜子", "正红的追忆"],
    ["鞋子", "正红的追忆"],
    ["头饰", "火神印象"],
    ["手饰", "火神印象"],
    ["背包", "火神印象"],
    ["袜子", "火神印象"],
    ["连衣", "火神印象"],
    ["鞋子", "火神印象"],
    ["帽子", "炼金学分院服"],
    ["背包", "炼金学分院服"],
    ["连衣", "炼金学分院服"],
    ["鞋子", "炼金学分院服"],
    ["帽子", "烈火守护印象"],
    ["手饰", "烈火守护印象"],
    ["背包", "烈火守护印象"],
    ["袜子", "烈火守护印象"],
    ["连衣", "烈火守护印象"],
    ["鞋子", "烈火守护印象"],
    ["上衣", "烟花伯爵印象"],
    ["下装", "烟花伯爵印象"],
    ["头饰", "烟花伯爵印象"],
    ["手饰", "烟花伯爵印象"],
    ["背包", "烟花伯爵印象"],
    ["袜子", "烟花伯爵印象"],
    ["鞋子", "烟花伯爵印象"],
    ["头饰", "熔岩布丁印象"],
    ["手饰", "熔岩布丁印象"],
    ["背包", "熔岩布丁印象"],
    ["袜子", "熔岩布丁印象"],
    ["连衣", "熔岩布丁印象"],
    ["鞋子", "熔岩布丁印象"],
    ["头饰", "爵士鹿印象"],
    ["手饰", "爵士鹿印象"],
    ["背包", "爵士鹿印象"],
    ["袜子", "爵士鹿印象"],
    ["连衣", "爵士鹿印象"],
    ["鞋子", "爵士鹿印象"],
    ["帽子", "獠牙猪印象"],
    ["手饰", "獠牙猪印象"],
    ["背包", "獠牙猪印象"],
    ["袜子", "獠牙猪印象"],
    ["连衣", "獠牙猪印象"],
    ["鞋子", "獠牙猪印象"],
    ["帽子", "玳塔印象"],
    ["手饰", "玳塔印象"],
    ["背包", "玳塔印象"],
    ["袜子", "玳塔印象"],
    ["连衣", "玳塔印象"],
    ["鞋子", "玳塔印象"],
    ["帽子", "琉璃水母印象"],
    ["手饰", "琉璃水母印象"],
    ["背包", "琉璃水母印象"],
    ["袜子", "琉璃水母印象"],
    ["连衣", "琉璃水母印象"],
    ["鞋子", "琉璃水母印象"],
    ["帽子", "电球咩咩印象"],
    ["手饰", "电球咩咩印象"],
    ["背包", "电球咩咩印象"],
    ["袜子", "电球咩咩印象"],
    ["连衣", "电球咩咩印象"],
    ["鞋子", "电球咩咩印象"],
    ["头饰", "画间沉铁兽印象"],
    ["手饰", "画间沉铁兽印象"],
    ["背包", "画间沉铁兽印象"],
    ["袜子", "画间沉铁兽印象"],
    ["连衣", "画间沉铁兽印象"],
    ["鞋子", "画间沉铁兽印象"],
    ["帽子", "画间法师手印象"],
    ["手饰", "画间法师手印象"],
    ["背包", "画间法师手印象"],
    ["袜子", "画间法师手印象"],
    ["连衣", "画间法师手印象"],
    ["鞋子", "画间法师手印象"],
    ["头饰", "白金独角兽印象"],
    ["手饰", "白金独角兽印象"],
    ["背包", "白金独角兽印象"],
    ["袜子", "白金独角兽印象"],
    ["连衣", "白金独角兽印象"],
    ["鞋子", "白金独角兽印象"],
    ["帽子", "皇家狮鹫印象"],
    ["手饰", "皇家狮鹫印象"],
    ["背包", "皇家狮鹫印象"],
    ["袜子", "皇家狮鹫印象"],
    ["连衣", "皇家狮鹫印象"],
    ["鞋子", "皇家狮鹫印象"],
    ["上衣", "盛夏回音"],
    ["下装", "盛夏回音"],
    ["帽子", "盛夏回音"],
    ["袜子", "盛夏回音"],
    ["鞋子", "盛夏回音"],
    ["头饰", "秩序鱿墨印象"],
    ["手饰", "秩序鱿墨印象"],
    ["背包", "秩序鱿墨印象"],
    ["袜子", "秩序鱿墨印象"],
    ["连衣", "秩序鱿墨印象"],
    ["鞋子", "秩序鱿墨印象"],
    ["帽子", "精灵学分院服"],
    ["背包", "精灵学分院服"],
    ["连衣", "精灵学分院服"],
    ["鞋子", "精灵学分院服"],
    ["上衣", "糖心暖阳"],
    ["下装", "糖心暖阳"],
    ["帽子", "糖心暖阳"],
    ["手饰", "糖心暖阳"],
    ["背包", "糖心暖阳"],
    ["鞋子", "糖心暖阳"],
    ["头饰", "红绒十字印象"],
    ["手饰", "红绒十字印象"],
    ["背包", "红绒十字印象"],
    ["袜子", "红绒十字印象"],
    ["连衣", "红绒十字印象"],
    ["鞋子", "红绒十字印象"],
    ["帽子", "绿野采风"],
    ["袜子", "绿野采风"],
    ["连衣", "绿野采风"],
    ["鞋子", "绿野采风"],
    ["上衣", "罗隐印象"],
    ["下装", "罗隐印象"],
    ["帽子", "罗隐印象"],
    ["手饰", "罗隐印象"],
    ["背包", "罗隐印象"],
    ["袜子", "罗隐印象"],
    ["鞋子", "罗隐印象"],
    ["帽子", "翠顶夫人印象"],
    ["手饰", "翠顶夫人印象"],
    ["背包", "翠顶夫人印象"],
    ["袜子", "翠顶夫人印象"],
    ["连衣", "翠顶夫人印象"],
    ["鞋子", "翠顶夫人印象"],
    ["头饰", "花衣蝶印象"],
    ["手饰", "花衣蝶印象"],
    ["背包", "花衣蝶印象"],
    ["袜子", "花衣蝶印象"],
    ["连衣", "花衣蝶印象"],
    ["鞋子", "花衣蝶印象"],
    ["帽子", "花魁蜂后印象"],
    ["手饰", "花魁蜂后印象"],
    ["背包", "花魁蜂后印象"],
    ["袜子", "花魁蜂后印象"],
    ["连衣", "花魁蜂后印象"],
    ["鞋子", "花魁蜂后印象"],
    ["上衣", "橙花的追忆"],
    ["下装", "橙花的追忆"],
    ["头饰", "橙花的追忆"],
    ["手饰", "橙花的追忆"],
    ["背包", "橙花的追忆"],
    ["袜子", "橙花的追忆"],
    ["鞋子", "橙花的追忆"],
    ["帽子", "蒲公英娃娃印象"],
    ["手饰", "蒲公英娃娃印象"],
    ["背包", "蒲公英娃娃印象"],
    ["袜子", "蒲公英娃娃印象"],
    ["连衣", "蒲公英娃娃印象"],
    ["鞋子", "蒲公英娃娃印象"],
    ["上衣", "蝎子王印象"],
    ["下装", "蝎子王印象"],
    ["头饰", "蝎子王印象"],
    ["手饰", "蝎子王印象"],
    ["背包", "蝎子王印象"],
    ["袜子", "蝎子王印象"],
    ["鞋子", "蝎子王印象"],
    ["头饰", "裘卡印象"],
    ["手饰", "裘卡印象"],
    ["背包", "裘卡印象"],
    ["袜子", "裘卡印象"],
    ["连衣", "裘卡印象"],
    ["鞋子", "裘卡印象"],
    ["上衣", "蹦床松鼠印象"],
    ["下装", "蹦床松鼠印象"],
    ["头饰", "蹦床松鼠印象"],
    ["手饰", "蹦床松鼠印象"],
    ["背包", "蹦床松鼠印象"],
    ["袜子", "蹦床松鼠印象"],
    ["鞋子", "蹦床松鼠印象"],
    ["头饰", "蹦蹦花印象"],
    ["手饰", "蹦蹦花印象"],
    ["背包", "蹦蹦花印象"],
    ["袜子", "蹦蹦花印象"],
    ["连衣", "蹦蹦花印象"],
    ["鞋子", "蹦蹦花印象"],
    ["手饰", "轻风省的果实"],
    ["玩偶服", "轻风省的果实"],
    ["鞋子", "轻风省的果实"],
    ["头套", "迷迷箱怪印象"],
    ["手饰", "迷迷箱怪印象"],
    ["背包", "迷迷箱怪印象"],
    ["袜子", "迷迷箱怪印象"],
    ["连衣", "迷迷箱怪印象"],
    ["鞋子", "迷迷箱怪印象"],
    ["上衣", "里拉鳐印象"],
    ["下装", "里拉鳐印象"],
    ["帽子", "里拉鳐印象"],
    ["手饰", "里拉鳐印象"],
    ["背包", "里拉鳐印象"],
    ["袜子", "里拉鳐印象"],
    ["鞋子", "里拉鳐印象"],
    ["上衣", "鎏金礼赞"],
    ["下装", "鎏金礼赞"],
    ["帽子", "鎏金礼赞"],
    ["鞋子", "鎏金礼赞"],
    ["帽子", "雪影娃娃印象"],
    ["手饰", "雪影娃娃印象"],
    ["背包", "雪影娃娃印象"],
    ["袜子", "雪影娃娃印象"],
    ["连衣", "雪影娃娃印象"],
    ["鞋子", "雪影娃娃印象"],
    ["帽子", "雪灵印象"],
    ["手饰", "雪灵印象"],
    ["背包", "雪灵印象"],
    ["袜子", "雪灵印象"],
    ["连衣", "雪灵印象"],
    ["鞋子", "雪灵印象"],
    ["上衣", "霹雳迪迪印象"],
    ["下装", "霹雳迪迪印象"],
    ["帽子", "霹雳迪迪印象"],
    ["手饰", "霹雳迪迪印象"],
    ["背包", "霹雳迪迪印象"],
    ["袜子", "霹雳迪迪印象"],
    ["鞋子", "霹雳迪迪印象"],
    ["帽子", "音速犬印象"],
    ["手饰", "音速犬印象"],
    ["背包", "音速犬印象"],
    ["袜子", "音速犬印象"],
    ["连衣", "音速犬印象"],
    ["鞋子", "音速犬印象"],
    ["上衣", "食尘短绒印象"],
    ["下装", "食尘短绒印象"],
    ["帽子", "食尘短绒印象"],
    ["手饰", "食尘短绒印象"],
    ["背包", "食尘短绒印象"],
    ["袜子", "食尘短绒印象"],
    ["鞋子", "食尘短绒印象"],
    ["上衣", "高脚鹬印象"],
    ["下装", "高脚鹬印象"],
    ["帽子", "高脚鹬印象"],
    ["手饰", "高脚鹬印象"],
    ["背包", "高脚鹬印象"],
    ["袜子", "高脚鹬印象"],
    ["鞋子", "高脚鹬印象"],
    ["头饰", "魔力猫印象"],
    ["手饰", "魔力猫印象"],
    ["背包", "魔力猫印象"],
    ["袜子", "魔力猫印象"],
    ["连衣", "魔力猫印象"],
    ["鞋子", "魔力猫印象"],
    ["帽子", "魔法学院校服"],
    ["背包", "魔法学院校服"],
    ["连衣", "魔法学院校服"],
    ["面饰", "魔法学院校服"],
    ["鞋子", "魔法学院校服"],
    ["上衣", "魔眷鸟印象"],
    ["下装", "魔眷鸟印象"],
    ["帽子", "魔眷鸟印象"],
    ["手饰", "魔眷鸟印象"],
    ["背包", "魔眷鸟印象"],
    ["袜子", "魔眷鸟印象"],
    ["鞋子", "魔眷鸟印象"],
    ["上衣", "魔草巫灵印象"],
    ["下装", "魔草巫灵印象"],
    ["帽子", "魔草巫灵印象"],
    ["手饰", "魔草巫灵印象"],
    ["背包", "魔草巫灵印象"],
    ["袜子", "魔草巫灵印象"],
    ["鞋子", "魔草巫灵印象"],
    ["帽子", "鸢尾映像"],
    ["背包", "鸢尾映像"],
    ["袜子", "鸢尾映像"],
    ["连衣", "鸢尾映像"],
    ["鞋子", "鸢尾映像"],
    ["帽子", "鸢尾童话"],
    ["背包", "鸢尾童话"],
    ["袜子", "鸢尾童话"],
    ["连衣", "鸢尾童话"],
    ["鞋子", "鸢尾童话"],
    ["帽子", "鸢尾黄昏"],
    ["背包", "鸢尾黄昏"],
    ["袜子", "鸢尾黄昏"],
    ["连衣", "鸢尾黄昏"],
    ["鞋子", "鸢尾黄昏"],
    ["头饰", "黑猫巫师印象"],
    ["手饰", "黑猫巫师印象"],
    ["背包", "黑猫巫师印象"],
    ["袜子", "黑猫巫师印象"],
    ["连衣", "黑猫巫师印象"],
    ["鞋子", "黑猫巫师印象"]
  ];

  // mobile/shared/shop.js
  var CARD_COUNT = 5;
  var TURN_MS = 460;
  var DEAL_MS = 440;
  var prices = {
    袜子: [4, 9],
    鞋子: [8, 16],
    手饰: [6, 12],
    面饰: [9, 18],
    帽子: [20, 40],
    头饰: [14, 28],
    头套: [22, 44],
    上衣: [24, 48],
    下装: [21, 42],
    连衣: [45, 90],
    背包: [18, 36],
    玩偶服: [48, 96]
  };
  var featured = /* @__PURE__ */ new Set([
    "星星眼印象",
    "白金独角兽印象",
    "异色白金独角兽印象",
    "星光狮印象",
    "岚鸟印象",
    "火神印象",
    "皇家狮鹫印象",
    "异色霹雳迪迪印象",
    "异色朔夜伊芙",
    "异色星星眼印象",
    "星云旅者印象",
    "影子剪纸印象",
    "异色影子剪纸印象",
    "异色布灵布灵印象",
    "霹雳迪迪印象",
    "烈火守护印象",
    "异色黑猫巫师印象",
    "异色玳塔印象",
    "异色叮叮恶魔印象",
    "异色小丑公爵印象",
    "明朗星愿",
    "浪漫星愿",
    "宁静星愿",
    "异色烟花伯爵印象",
    "雪灵印象",
    "异色雪影娃娃",
    "寂灭骨龙印象",
    "异色幻影灵菇印象",
    "异色花衣蝶",
    "异色高脚鹬"
  ]);
  function makeCard(id) {
    const [kind, name] = catalog[id];
    const gold = featured.has(name);
    return { id, kind, name, gold, price: prices[kind][gold ? 1 : 0], turned: null };
  }
  function createShop(random = Math.random) {
    let bag = [];
    let cursor = 0;
    const state = { round: 0, cards: [], previous: null, dealt: -Infinity, opened: 0 };
    function shuffle() {
      bag = catalog.map((item, id) => id);
      for (let i = bag.length - 1; i > 0; --i) {
        const j = Math.floor(random() * (i + 1));
        const tmp = bag[j];
        bag[j] = bag[i];
        bag[i] = tmp;
      }
      const last = new Set(state.cards.map((c) => c.id));
      for (let i = 0, j = CARD_COUNT; i < CARD_COUNT; i++) {
        if (!last.has(bag[i])) continue;
        while (last.has(bag[j])) j++;
        const tmp = bag[j];
        bag[j] = bag[i];
        bag[i] = tmp;
        j++;
      }
      cursor = 0;
    }
    function deal(now, initial = false) {
      if (!initial && now - state.dealt < DEAL_MS) return false;
      if (cursor + CARD_COUNT > bag.length) shuffle();
      state.previous = initial ? null : state.cards;
      state.cards = bag.slice(cursor, cursor + CARD_COUNT).map(makeCard);
      cursor += CARD_COUNT;
      state.dealt = initial ? -Infinity : now;
      state.opened = 0;
      state.round++;
      return true;
    }
    function turn(index, now) {
      const c = state.cards[index];
      if (!c || c.turned !== null) return false;
      state.previous = null;
      c.turned = now;
      state.opened++;
      return true;
    }
    function advance(now) {
      if (now - state.dealt >= DEAL_MS) state.previous = null;
    }
    deal(0, true);
    return { state, deal, turn, advance };
  }

  // mobile/safe-layout.js
  function identityRect(r) {
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
  }
  function clampRect(r, bounds) {
    return {
      left: Math.max(bounds.left, r.left),
      top: Math.max(bounds.top, r.top),
      right: Math.min(bounds.right, r.right),
      bottom: Math.min(bounds.bottom, r.bottom)
    };
  }
  function fallbackSafeArea(bounds, scene2) {
    const w = bounds.right - bounds.left;
    const h = bounds.bottom - bounds.top;
    const isDetail = scene2 === "detail";
    const side = isDetail ? 0.12 : 0.2;
    return {
      left: bounds.left + w * side,
      top: bounds.top + h * 0.15,
      right: bounds.right - w * side,
      bottom: bounds.top + h * (isDetail ? 0.9 : 0.75)
    };
  }
  function resolveSafeRegions(viewport, snapshot2, scene2 = "feed", options = {}) {
    if (viewport && viewport.safe && Array.isArray(viewport.avoids)) return viewport;
    const transformRect = options.transformRect || identityRect;
    const fallbackBounds = options.fallbackBounds || viewport;
    const cx = (viewport.left + viewport.right) / 2;
    const cy = (viewport.top + viewport.bottom) / 2;
    if (!snapshot2 || !snapshot2.safeArea) {
      return { viewport, safe: fallbackSafeArea(fallbackBounds, scene2), avoids: [], cx, cy };
    }
    const safe = clampRect(transformRect(snapshot2.safeArea), viewport);
    const avoids = Array.isArray(snapshot2.avoidAreas) ? snapshot2.avoidAreas.map((raw) => clampRect(transformRect(raw), viewport)).filter((r) => r.right > r.left && r.bottom > r.top) : [];
    return { viewport, safe, avoids, cx, cy };
  }
  function freeHorizontalSpans(safe, avoids, yTop, yBottom, minWidth, gap = 0) {
    let spans = [[safe.left, safe.right]];
    for (let i = 0; i < avoids.length; i++) {
      const a = avoids[i];
      if (a.bottom + gap <= yTop || a.top - gap >= yBottom) continue;
      const aL = a.left - gap;
      const aR = a.right + gap;
      const next = [];
      for (let j = 0; j < spans.length; j++) {
        const [sL, sR] = spans[j];
        if (aR <= sL || aL >= sR) {
          next.push([sL, sR]);
          continue;
        }
        if (aL > sL) next.push([sL, aL]);
        if (aR < sR) next.push([aR, sR]);
      }
      spans = next;
    }
    return spans.filter(([sL, sR]) => sR - sL >= minWidth);
  }
  function centeredBand(yTop, yBottom, viewportOrRegions, snapshot2, scene2 = "feed", options = {}) {
    const { safe, avoids, cx } = resolveSafeRegions(viewportOrRegions, snapshot2, scene2, options);
    const top = Math.max(safe.top, Math.min(safe.bottom, yTop));
    const bottom = Math.max(top, Math.min(safe.bottom, yBottom));
    const minW = options.minWidth ?? 1;
    const gap = options.gap ?? 0;
    const spans = freeHorizontalSpans(safe, avoids, top, Math.max(top + 1, bottom), minW, gap);
    for (let i = 0; i < spans.length; i++) {
      const [sL, sR] = spans[i];
      if (sL < cx && sR > cx) {
        const half = Math.min(cx - sL, sR - cx);
        if (half * 2 >= minW) {
          return { left: cx - half, top, right: cx + half, bottom, width: half * 2, cx };
        }
      }
    }
    let best = null;
    for (let i = 0; i < spans.length; i++) {
      const [sL, sR] = spans[i];
      const mid = (sL + sR) / 2;
      const dx = Math.abs(mid - cx);
      if (!best || dx < best.dx || dx === best.dx && sR - sL > best.width) {
        best = { left: sL, top, right: sR, bottom, width: sR - sL, cx: mid, dx };
      }
    }
    if (best) return { left: best.left, top, right: best.right, bottom, width: best.width, cx: best.cx };
    return { left: safe.left, top, right: safe.right, bottom, width: Math.max(0, safe.right - safe.left), cx: (safe.left + safe.right) / 2 };
  }
  function isPointInteractive(point, viewportOrRegions, snapshot2, scene2 = "feed", options = {}) {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return false;
    const { safe, avoids } = resolveSafeRegions(viewportOrRegions, snapshot2, scene2, options);
    const { x, y } = point;
    if (x < safe.left || x > safe.right || y < safe.top || y > safe.bottom) return false;
    const gap = options.avoidGap ?? 0;
    for (let i = 0; i < avoids.length; i++) {
      const a = avoids[i];
      if (x >= a.left - gap && x <= a.right + gap && y >= a.top - gap && y <= a.bottom + gap) {
        return false;
      }
    }
    return true;
  }

  // mobile/shared/layout.js
  var CARD_RATIO = 698 / 400;
  var clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  var rect = (x, y, w, h) => ({ x, y, w, h });
  var contains = (r, p) => r && p.x >= r.x && p.y >= r.y && p.x < r.x + r.w && p.y < r.y + r.h;
  var centerRect = (cx, y, w, h) => rect(cx - w / 2, y, w, h);
  function row(cx, top, count, w, gap) {
    const x = cx - ((w + gap) * count - gap) * 0.5;
    const cards = [];
    for (let i = 0; i < count; i++) cards.push(rect(x + i * (w + gap), top, w, w * CARD_RATIO));
    return cards;
  }
  function portrait(regions, feed, allowDetail = false) {
    const { safe, viewport } = regions;
    const width = viewport.right, height = viewport.bottom;
    const unit = Math.min(width / 390, height / 770);
    const top = safe.top + (feed ? 4 : 12) * unit;
    const bottom = safe.bottom - (feed ? width / 20 : 16 * unit);
    const H2 = Math.max(1, bottom - top);
    const B = (a, b) => centeredBand(a, b, regions, null, "feed", { gap: 4 * unit });
    const buttonH = Math.min(H2 * 0.15, Math.max(width * 88 / 720, 54 * unit));
    const titleH = Math.min(70 * unit, H2 * 0.108);
    const barH = Math.min(31 * unit, H2 * 0.058);
    const gap = clamp(H2 * 0.018, 5 * unit, 15 * unit);
    const headerH = titleH + barH + gap;
    const maxSize = (H2 - headerH - buttonH - 4 * gap) / (2 * CARD_RATIO);
    let size = Math.min(maxSize, width / (feed ? 3.29 : 3.24));
    let y1, y2, b1, b2, tY, bY;
    for (let i = 0; i < 5; i++) {
      const pad = Math.max(0, H2 - headerH - buttonH - size * CARD_RATIO * 2 - gap * 4);
      tY = top + pad * 0.23;
      y1 = tY + headerH + gap * 1.3 + pad * 0.2;
      y2 = y1 + size * CARD_RATIO + gap + pad * 0.08;
      bY = y2 + size * CARD_RATIO + gap * 1.7 + pad * 0.24;
      b1 = B(y1, y1 + size * CARD_RATIO);
      b2 = B(y2, y2 + size * CARD_RATIO);
      const next = Math.max(1, Math.min(size, b1.width / 3.28, b2.width / 2.25));
      if (Math.abs(next - size) < 0.1) break;
      size = next;
    }
    const cardGap = size * 0.079;
    const tBand = B(tY, tY + titleH);
    const barBand = B(tY + titleH, tY + headerH);
    const buttonBand = B(bY, bY + buttonH);
    const titleW = Math.min(tBand.width * 0.94, titleH * 3.41);
    const barWidth = Math.min(barBand.width * 0.94, barH * 6.35);
    const entry = allowDetail ? Math.min(width * 0.126, buttonH) : 0;
    const buttonW = Math.min(buttonBand.width - entry - (entry ? gap : 0), buttonH * 4.02);
    const mainCX = buttonBand.cx - (entry ? (entry + gap) / 2 : 0);
    return {
      vertical: true,
      width,
      height,
      feed,
      title: centerRect(tBand.cx, tY, titleW, titleW / 3.41),
      status: centerRect(barBand.cx, tY + titleH + gap * 0.65, barWidth, barH),
      cards: [...row(b1.cx, y1, 3, size, cardGap), ...row(b2.cx, y2, 2, size, cardGap)],
      refresh: centerRect(mainCX, bY, buttonW, buttonH),
      expand: entry ? rect(mainCX + buttonW / 2 + gap, bY + (buttonH - entry) / 2, entry, entry) : null
    };
  }
  function landscape(regions, hosted = false) {
    const { safe, viewport } = regions;
    const width = viewport.right, height = viewport.bottom;
    const H2 = safe.bottom - safe.top, W2 = safe.right - safe.left;
    const bookW = Math.min(width * 0.14, height * 0.31);
    const l = Math.max(safe.left, bookW * 1.34), r = Math.min(safe.right, width * 0.946);
    const available = r - l;
    const groupCX = (l + r) / 2;
    const cardW = Math.max(1, Math.min(available / 5.26, H2 * 0.365, W2 * 0.177));
    const cardH = cardW * CARD_RATIO;
    const gap = cardW * 0.061;
    const spare = H2 - cardH - cardW * 0.985;
    const cardY = safe.bottom - cardH - Math.max(0.036 * H2, (spare - cardW * 0.31) * 0.5);
    const endX = groupCX + cardW * 2.5 + gap * 2;
    const headSpace = cardY - safe.top;
    const titleW = Math.min(cardW * 1.82, headSpace * 1.63);
    const statusH = Math.min(cardW * 0.185, headSpace * 0.192);
    const buttonH = Math.min(cardW * 0.265, headSpace * 0.234);
    const titleY = cardY - titleW / 3.41 - buttonH - cardW * 0.184;
    const refresh = rect(endX - buttonH * 4.02, cardY - buttonH - cardW * 0.094, buttonH * 4.02, buttonH);
    const statusW = statusH * 6.35;
    return {
      vertical: false,
      width,
      height,
      bookW,
      bookTop: hosted ? safe.top + 4 : 0,
      feed: false,
      title: rect(endX - titleW, titleY, titleW, titleW / 3.41),
      status: rect(refresh.x - statusW - cardW * 0.08, refresh.y + (buttonH - statusH) * 0.5, statusW, statusH),
      cards: row(groupCX, cardY, 5, cardW, gap),
      refresh,
      expand: null
    };
  }
  function hit(layout, p) {
    if (!layout || !p) return null;
    if (contains(layout.refresh, p)) return "refresh";
    if (contains(layout.expand, p)) return "expand";
    const i = layout.cards.findIndex((c) => contains(c, p));
    return i < 0 ? null : i;
  }

  // mobile/shared/draw.js
  var TAU = 2 * Math.PI;
  var sat = (t) => clamp(t, 0, 1);
  var smooth = (t) => t * t * (3 - 2 * t);
  var art = (c, img, x, y, w, h = w) => {
    if (img && w > 0 && h > 0) c.drawImage(img, x, y, w, h);
  };
  var color = "#fff8e6";
  var ink = "#202027";
  function pill(c, x, y, w, h, bg, stroke = null, line = 1) {
    const r = Math.min(h, w) / 2;
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
    c.lineTo(x + r, y + h);
    c.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5);
    c.closePath();
    c.fillStyle = bg;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = line;
      c.stroke();
    }
  }
  function text(c, font, s, x, y, px, col = color, align = "center", limit = 0) {
    c.textAlign = align;
    c.textBaseline = "middle";
    c.fillStyle = col;
    c.font = px + "px " + font;
    if (limit > 0) {
      const w = c.measureText(s).width;
      if (w > limit) c.font = px * limit / w + "px " + font;
    }
    c.fillText(s, x, y);
  }
  function moveStar(c, img, x, y, size, angle, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.globalAlpha = alpha;
    art(c, img, -size / 2, -size / 2, size);
    c.restore();
  }
  var stars = [
    [0.28, 0.2, 0.117, -0.15],
    [0.335, 0.115, 0.089, 0.07],
    [0.385, 0.26, 0.076, 0.4],
    [0.365, 0.39, 0.101, -0.2],
    [0.485, 0.32, 0.075, -0.28],
    [0.69, 0.135, 0.135, 0.2],
    [0.9, 0.345, 0.081, -0.3],
    [0.625, 0.245, 0.051, 0.3],
    [0.204, 0.58, 0.15, -0.14],
    [0.5, 0.84, 0.085, 0.16],
    [0.95, 0.89, 0.096, 0.4]
  ];
  var smallStars = Array.from({ length: 34 }, (_, i) => [
    (i * 113 + 59) % 347 / 347,
    (i * 167 + 31) % 379 / 379,
    0.012 + i * 13 % 17 / 540,
    i * 0.793
  ]);
  var portraitStars = [
    [0.08, 0.124, 0.133, -0.16],
    [0.205, 0.056, 0.099, 0.4],
    [0.9, 0.205, 0.14, 0.24],
    [0.797, 0.085, 0.095, 0.03],
    [0.064, 0.456, 0.096, -0.24],
    [0.888, 0.646, 0.15, 0.3],
    [0.1, 0.717, 0.21, -0.25],
    [0.765, 0.86, 0.132, 0.24],
    [0.16, 0.92, 0.066, 0.01]
  ];
  function background(c, a, l, now) {
    const { width: w, height: h, bookW, vertical } = l;
    const t = now / 1e3;
    c.fillStyle = "#17294c";
    c.fillRect(0, 0, w, h);
    const sky = a.night, u = sky.width / 2800, v = sky.height / 1260;
    if (!vertical) {
      c.drawImage(sky, 381 * u, 0, 2376 * u, 1260 * v, bookW - 0.5, 0, w - bookW + 0.5, h);
    } else {
      const sw = clamp(1260 * w / h * 1.35, 805, 2050);
      c.drawImage(sky, 392 * u, 0, sw * u, 1260 * v, 0, 0, w, h);
    }
    const spots = vertical ? portraitStars : stars;
    const d = vertical ? w : Math.min(w * 0.54, h);
    for (let i = 0; i < spots.length; i++) {
      const [x, y, z, rot] = spots[i], phase = t * 1.32 + i * 2.56;
      const p = 0.5 + 0.5 * Math.sin(phase);
      moveStar(
        c,
        a.spark,
        w * x + d * 0.032 * Math.sin(phase * 0.63),
        h * y + Math.cos(phase) * d * 0.021,
        d * z * (0.86 + 0.21 * p),
        rot + Math.sin(phase) * 0.14,
        0.18 + 0.8 * p * p
      );
    }
    for (const [x, y, z, r] of smallStars) {
      const p = (Math.sin(t * 1.7 + r) + 1) / 2;
      if (p < 0.15) continue;
      moveStar(c, a.flare, w * x, h * y, (0.45 + p) * z * d, 0, 0.9 * p * p);
    }
    if (!vertical && a.book) {
      const bw = bookW * 548 / 381;
      c.drawImage(sky, 0, 0, 381 * u, 1260 * v, 0, 0, bookW + 0.5, h);
      const dy2 = l.bookTop || 0;
      const scale = bw / 548;
      c.drawImage(a.book, 381, 0, 167, 561, bookW, dy2, 167 * scale, 561 * scale);
      c.drawImage(a.book, 0, 0, 382, 131, 0, dy2, 382 * scale, 131 * scale);
    }
  }
  function title(c, a, r) {
    const { x, y, w, h } = r;
    art(c, a.spark, x - 0.15 * h, y - 0.15 * h, h * 1.31);
    art(c, a.title, x, y, w, h);
  }
  function status(c, a, font, r, s) {
    const { x, y, w, h } = r;
    const d = Math.min(h, w / 6);
    const n = String(s.round).padStart(2, "0");
    pill(c, x, y, w, h, "rgba(25,25,31,.94)", "#4e4c56", Math.max(0.6, h * 0.035));
    art(c, a.star, x + d * 0.19, y + (h - d * 0.68) / 2, d * 0.73, d * 0.67);
    text(c, font, "第 " + n + " 轮", x + w * 0.31, y + h * 0.49, d * 0.51, "#ffd169", "center", w * 0.285);
    c.fillStyle = "#67636b";
    c.fillRect(x + w * 0.51, y + h * 0.24, Math.max(0.8, d * 0.043), h * 0.52);
    text(c, font, "已翻 " + s.opened + "/5", x + w * 0.744, y + h * 0.49, d * 0.5, s.opened === 5 ? "#ffdd83" : color, "center", w * 0.39);
  }
  function refreshButton(c, a, font, r, pressed, hover, amount = 1, label = "刷新商店") {
    const { x, y, w, h } = r;
    const k = pressed ? 0.955 : hover ? 1.036 : 1;
    c.save();
    c.translate(x + w / 2, y + h / 2);
    c.scale(k, k);
    art(c, a.button, -w / 2, -h / 2, w, h);
    const size = Math.min(h * 0.421, w * 0.115);
    const centerY = -h * 0.049;
    const xStart = -size * 2.18;
    c.save();
    c.translate(xStart, centerY);
    c.rotate(TAU * smooth(amount));
    c.beginPath();
    c.arc(0, 0, size * 0.403, -Math.PI * 0.05, Math.PI * 1.72);
    c.strokeStyle = ink;
    c.lineCap = "round";
    c.lineWidth = size * 0.119;
    c.stroke();
    c.beginPath();
    c.moveTo(size * 0.33, -size * 0.57);
    c.lineTo(size * 0.34, -size * 0.19);
    c.lineTo(-size * 0.028, -size * 0.224);
    c.closePath();
    c.fillStyle = ink;
    c.fill();
    c.restore();
    text(c, font, label, size * 0.68, centerY - 1, size, ink, "center", w * 0.62);
    c.restore();
  }
  function expand(c, r, pressed) {
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2, w = r.w * (pressed ? 0.92 : 1);
    pill(c, cx - w * 0.455, cy - w * 0.455, w * 0.91, w * 0.91, "#212134", "#f4dfb8", w * 0.032);
    c.save();
    c.translate(cx, cy);
    c.lineJoin = "round";
    c.lineCap = "round";
    c.lineWidth = w * 0.056;
    c.strokeStyle = color;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(-w * 0.192, -w * 0.072);
      c.lineTo(-w * 0.192, -w * 0.192);
      c.lineTo(-w * 0.072, -w * 0.192);
      c.stroke();
      c.rotate(Math.PI / 2);
    }
    c.restore();
  }
  function cardLabel(c, font, card, small) {
    if (small) {
      const namePx = Math.min(51, 354 / card.name.length);
      text(c, font, card.name, 200, 46, namePx, color, "center", 354);
      const width = card.kind.length * 40 + 46;
      pill(
        c,
        200 - width / 2,
        88,
        width,
        55,
        card.gold ? "#652b15" : "#37235b",
        card.gold ? "#ffcd78" : "#caadff",
        3
      );
      text(c, font, card.kind, 200, 115, 40, card.gold ? "#fff0ab" : "#f5edff", "center", width - 24);
      return;
    }
    const s = card.kind + "-" + card.name;
    const px = Math.min(42, 361 / (card.kind.length + card.name.length + 0.42));
    text(c, font, s, 200, 47, px, color, "center", 361);
  }
  function gem(c, x, y, size, col) {
    const p = size * 0.23;
    c.beginPath();
    c.moveTo(x, y - size);
    c.lineTo(x + p, y - p);
    c.lineTo(x + size, y);
    c.lineTo(x + p, y + p);
    c.lineTo(x, y + size);
    c.lineTo(x - p, y + p);
    c.lineTo(x - size, y);
    c.lineTo(x - p, y - p);
    c.closePath();
    c.strokeStyle = "#2c1e40";
    c.lineWidth = 6;
    c.stroke();
    c.fillStyle = col;
    c.fill();
  }
  function face(c, a, font, card, age, frameTime, texture, small = false) {
    art(c, card.gold ? a.gold : a.violet, 0, 0, 400, 698);
    cardLabel(c, font, card, small);
    const k = sat((age - TURN_MS * 0.45) / 215);
    const float = Math.sin(frameTime * 27e-4 + card.id * 0.86) * 3;
    const size = (0.76 + 0.24 * smooth(k) + 0.08 * Math.sin(k * Math.PI)) * 350;
    if (texture == null ? void 0 : texture.atlas) c.drawImage(texture.atlas.image, texture.sx, texture.sy, 256, 256, 200 - size * 0.5, 323 - size * 0.5 + float, size, size);
    else if (texture) art(c, texture, 200 - size * 0.5, 323 - size * 0.5 + float, size);
    else text(c, font, "加载中", 200, 325, 38);
    gem(c, 272, 537, 20, "#a4ecff");
    gem(c, 314, 525, 29, "#ffa9de");
    if (card.gold) gem(c, 352, 497, 26, "#fff16b");
    const amount = String(card.price);
    const px = small ? 59 : 52;
    c.font = px + "px " + font;
    const start = 200 - (c.measureText(amount).width + 63) / 2;
    art(c, a.prism, start, 618, 56, 55);
    text(c, font, amount, start + 63, 647, px, color, "left");
  }
  function drawCard(c, a, font, layout, card, index, old, now, dealt, down, over, reduced) {
    const r = layout.cards[index];
    const age = card.turned === null ? -1 : now - card.turned;
    const u = age < 0 ? 0 : reduced ? 1 : sat(age / TURN_MS);
    let pick = card;
    let front = u >= 0.47;
    let sweep = 0, scale = 1, lift = 0, tilt = 0;
    if (old && !reduced) {
      const progress = sat((now - dealt - index * 35) / (DEAL_MS - 140));
      const f = smooth(progress);
      sweep = f;
      lift = Math.sin(Math.PI * f) * 0.045;
      if (progress < 0.5) {
        pick = old;
        front = old.turned !== null;
      }
    } else if (u > 0 && u < 1) {
      sweep = smooth(sat((u - 0.045) / 0.85));
      front = sweep >= 0.5;
      scale = 1 + 0.075 * Math.sin(u * Math.PI);
      lift = 0.098 * Math.sin(u * Math.PI);
      tilt = 0.047 * Math.sin(sweep * TAU);
    } else if (down && !front) {
      scale = 0.964;
    } else if (over && !front) {
      scale = 1.026;
      lift = 0.032;
    }
    const cos = Math.abs(Math.cos(sweep * Math.PI));
    const cx = r.x + r.w * 0.5, cy = r.y + r.h * (0.5 - lift);
    c.save();
    c.translate(cx, cy);
    c.transform(r.w / 400 * scale * Math.max(0.026, cos), tilt * r.h / 698, 0, r.h / 698 * scale, 0, 0);
    c.translate(-200, -349);
    if (front) face(c, a, font, pick, reduced ? Infinity : now - pick.turned, reduced ? 0 : now, a.items.get(pick.id), layout.vertical || r.w < 145);
    else {
      art(c, a.back, 0, 0, 400, 698);
      if (r.w < 140) c.drawImage(a.back, 104, 621, 192, 52, 71, 612, 258, 70);
    }
    if (sweep > 0 && sweep < 1) {
      c.globalAlpha = (1 - cos) * 0.6;
      c.fillStyle = "#fff7d5";
      c.fillRect(8, 8, 384, 679);
    }
    c.restore();
    if (!reduced && age > 215 && age < 825) {
      const phase = (age - 215) / 610;
      const power = Math.sin(Math.sqrt(phase) * Math.PI);
      const n = card.gold ? 10 : 7;
      for (let i = 0; i < n; i++) {
        const angle = i * TAU / n + index;
        const radius = r.w * (0.31 + phase * 0.4);
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius * 1.08 - phase * r.h * 0.08;
        moveStar(c, i % 3 === 1 ? a.spark : a.flare, x, y, r.w * power * (i % 3 === 1 ? 0.24 : 0.31), angle + phase, power);
      }
    }
  }
  function render(c, a, font, layout, state, now, ui) {
    var _a;
    background(c, a, layout, ui.reduced ? 0 : now);
    title(c, a, layout.title);
    status(c, a, font, layout.status, state);
    for (let i = 0; i < state.cards.length; i++) {
      drawCard(c, a, font, layout, state.cards[i], i, (_a = state.previous) == null ? void 0 : _a[i], now, state.dealt, ui.pressed === i, ui.hover === i, ui.reduced);
    }
    refreshButton(c, a, font, layout.refresh, ui.pressed === "refresh", ui.hover === "refresh", ui.reduced ? 1 : sat((now - state.dealt) / DEAL_MS));
    if (layout.expand) expand(c, layout.expand, ui.pressed === "expand");
  }
  function loading(c, w, h, font, progress, failed, artwork) {
    if (artwork == null ? void 0 : artwork.night) background(c, artwork, { width: w, height: h, bookW: w * 0.14, vertical: w < h }, 0);
    else {
      c.fillStyle = "#16254d";
      c.fillRect(0, 0, w, h);
    }
    const sz = Math.min(w * 0.54, h * 0.58, 354);
    const x = w * 0.5;
    if (artwork == null ? void 0 : artwork.title) title(c, artwork, { x: x - sz / 2, y: h / 2 - sz * 0.29, w: sz, h: sz / 3.41 });
    else text(c, font, "随机商店", x, h * 0.5 - sz * 0.13, sz * 0.21);
    const y = h * 0.5 + sz * 0.086;
    pill(c, x - sz * 0.48, y, sz * 0.96, sz * 0.038, "#323652");
    if (progress > 0) pill(c, x - sz * 0.48, y, sz * 0.96 * Math.max(progress, 0.05), sz * 0.038, "#ffcd5c");
    text(c, font, failed ? "加载失败，点击重试" : "正在备货 " + Math.round(progress * 100) + "%", x, y + sz * 0.129, sz * 0.074);
  }

  // mobile/shared/app.js
  var textures = ["night", "book", "back", "title", "star", "prism", "spark", "flare", "gold", "violet", "button"];
  var texturePath = (name) => "assets/" + name + (name === "night" ? ".jpg" : ".png");
  function startShop(host2) {
    const shop = createShop();
    const { state } = shop;
    const a = { items: /* @__PURE__ */ new Map() };
    const ui = { pressed: null, hover: null, reduced: !!host2.reduced };
    let pressedPoint = null, scene2, layout, tick = 0, raf = null, lastDraw = -Infinity, lastTick = 0;
    let w = 0, h = 0, visible = false, ready2 = false, loaded2 = false, failed = false, progress = 0;
    let font = "sans-serif", gen = 0, changed = true, staging = false;
    const canvas2 = host2.canvas;
    const c = canvas2.getContext("2d");
    function resetInput() {
      ui.pressed = null;
      ui.hover = null;
      pressedPoint = null;
    }
    function size(width, height, dpr2, next) {
      if (!(width > 0 && height > 0)) return;
      const W2 = Math.round(width * dpr2), H2 = Math.round(height * dpr2);
      if (canvas2.width !== W2) canvas2.width = W2;
      if (canvas2.height !== H2) canvas2.height = H2;
      w = width;
      h = height;
      scene2 = next;
      layout = scene2.layout();
      resetInput();
      invalidate();
    }
    function show(value) {
      var _a;
      if (visible === value) return;
      visible = value;
      lastTick = 0;
      if (!visible) {
        resetInput();
        if (raf !== null) cancelAnimationFrame(raf);
        raf = null;
        (_a = host2.silence) == null ? void 0 : _a.call(host2);
      } else invalidate();
    }
    function invalidate() {
      changed = true;
      if (visible && raf === null) raf = requestAnimationFrame(frame);
    }
    function frame(ts) {
      raf = null;
      if (!visible || !layout) return;
      if (!Number.isFinite(ts)) ts = Date.now();
      if (lastTick !== 0) tick += Math.max(0, Math.min(120, ts - lastTick));
      lastTick = ts;
      const animating = tick - state.dealt < DEAL_MS || state.cards.some((card) => card.turned !== null && tick - card.turned < TURN_MS + 400);
      const refreshRate = ui.reduced ? 12 : animating || host2.fast ? 60 : 30;
      if (changed || tick - lastDraw >= 1e3 / refreshRate - 2) {
        lastDraw = tick;
        changed = false;
        c.setTransform(canvas2.width / w, 0, 0, canvas2.height / h, 0, 0);
        shop.advance(tick);
        if (loaded2 && !failed) {
          render(c, a, font, layout, state, tick, ui);
          if (!ready2) {
            ready2 = true;
            host2.ready();
          }
        } else loading(c, w, h, font, progress, failed, a);
      }
      if (visible && raf === null && (loaded2 || changed)) raf = requestAnimationFrame(frame);
    }
    async function images(cards, token, report) {
      var _a, _b;
      const entries = host2.loadCards ? await host2.loadCards(cards, report) : await Promise.all(cards.map(async (card) => {
        const im = await host2.image(host2.items + "/" + card.id + ".png");
        if (token === gen) report();
        return [card.id, im];
      }));
      if (token !== gen) {
        for (const [, img] of entries) (_a = host2.free) == null ? void 0 : _a.call(host2, img);
        return;
      }
      const keep = new Set(entries.map((e) => e[0]));
      if (state.previous) for (const old of state.previous) keep.add(old.id);
      for (const [id, img] of a.items) {
        if (keep.has(id)) continue;
        (_b = host2.free) == null ? void 0 : _b.call(host2, img);
        a.items.delete(id);
      }
      for (const [id, img] of entries) a.items.set(id, img);
    }
    function error(err, token) {
      if (token !== gen) return;
      console.error("备货失败", String((err == null ? void 0 : err.message) || err));
      failed = true;
      staging = false;
      invalidate();
    }
    async function boot() {
      var _a;
      const token = ++gen;
      failed = false;
      progress = 0;
      loaded2 = false;
      invalidate();
      let count = 0;
      const bump = () => {
        if (token !== gen) return;
        progress = Math.max(progress, ++count / (textures.length + 7));
        invalidate();
      };
      try {
        await Promise.all([
          ...textures.map(async (name) => {
            if (!a[name]) a[name] = await host2.image(texturePath(name));
            bump();
          }),
          Promise.resolve().then(() => host2.font()).then((f) => {
            if (f) font = f;
            bump();
          }),
          Promise.resolve().then(() => {
            var _a2;
            return (_a2 = host2.prepare) == null ? void 0 : _a2.call(host2, (p) => {
              if (token === gen) {
                progress = Math.max(progress, (count + p * 5) / (textures.length + 7));
                invalidate();
              }
            });
          }).then(() => {
            bump();
            return images(state.cards, token, bump);
          })
        ]);
        if (token !== gen) return;
        loaded2 = true;
        progress = 1;
        staging = false;
        (_a = host2.describe) == null ? void 0 : _a.call(host2, state);
        invalidate();
      } catch (err) {
        error(err, token);
      }
    }
    function action(target) {
      var _a, _b;
      if (failed) {
        void boot();
        return;
      }
      if (!loaded2 || !visible || target === null) return;
      if (target === "expand") {
        (_a = scene2.expand) == null ? void 0 : _a.call(scene2);
        return;
      }
      if (target === "refresh") {
        if (staging || !shop.deal(tick)) return;
        const token = ++gen;
        staging = true;
        host2.sound("refresh");
        images(state.cards, token, () => {
        }).then(() => {
          if (token === gen) {
            staging = false;
            invalidate();
          }
        }, (e) => error(e, token));
      } else if (Number.isInteger(target)) {
        if (!shop.turn(target, tick)) return;
        host2.sound("flip");
      }
      (_b = host2.describe) == null ? void 0 : _b.call(host2, state);
      invalidate();
    }
    function pointer2(type, p) {
      var _a, _b;
      if (!visible || !layout) return;
      if (type === "cancel") {
        resetInput();
        invalidate();
        return;
      }
      if (failed) {
        if (type === "up") void boot();
        return;
      }
      if (!loaded2 || !p) return;
      const target = scene2.enabled(p) ? hit(layout, p) : null;
      const enabled = typeof target !== "number" || state.cards[target].turned === null;
      const hot = enabled ? target : null;
      if (type === "down") {
        ui.pressed = hot;
        pressedPoint = p;
        (_a = host2.unlock) == null ? void 0 : _a.call(host2);
      } else if (type === "move") {
        if (pressedPoint && (Math.abs(pressedPoint.x - p.x) > 12 || Math.abs(pressedPoint.y - p.y) > 12)) ui.pressed = null;
        if (host2.hover) {
          if (ui.hover === hot) return;
          ui.hover = hot;
          host2.hover(hot !== null);
        }
      } else if (type === "up") {
        const choice = ui.pressed, origin = pressedPoint;
        ui.pressed = null;
        pressedPoint = null;
        if (choice !== null && choice === hot && origin && Math.abs(origin.x - p.x) < 14 && Math.abs(origin.y - p.y) < 14) {
          if (typeof choice === "number") {
            ui.hover = null;
            (_b = host2.hover) == null ? void 0 : _b.call(host2, false);
          }
          action(choice);
        }
      }
      invalidate();
    }
    function key(e) {
      var _a, _b;
      if (!visible || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const key2 = (e.key || "").toLowerCase();
      const code = e.code || "";
      const digit = Number(key2) || Number(code.replace(/^(Digit|Numpad)/, ""));
      if (digit >= 1 && digit <= 5) {
        (_a = host2.unlock) == null ? void 0 : _a.call(host2);
        action(digit - 1);
        return true;
      }
      if (key2 === "r" || code === "KeyR" || key2 === " " || code === "Space") {
        (_b = host2.unlock) == null ? void 0 : _b.call(host2);
        action("refresh");
        return true;
      }
    }
    return { size, show, boot, pointer: pointer2, key };
  }

  // mobile/shared/audio.js
  function samplePool(create) {
    const voices = [];
    let cursor = 0, warned = false;
    function report(err) {
      if (!warned) console.warn("翻牌音效不可用", String((err == null ? void 0 : err.message) || err));
      warned = true;
    }
    return {
      sound(kind) {
        try {
          const idx = cursor++ % 3;
          const voice = voices[idx] || (voices[idx] = create("assets/flip.mp3"));
          if (!voice) return;
          voice.volume = kind === "flip" ? 0.7 : 0.44;
          if (voice.seek) voice.seek(0);
          else voice.currentTime = 0;
          const job = voice.play();
          if (job == null ? void 0 : job.catch) job.catch((err) => {
            if ((err == null ? void 0 : err.name) !== "AbortError") report(err);
          });
        } catch (e) {
          report(e);
        }
      },
      silence() {
        for (const v of voices) {
          if (!v) continue;
          try {
            v.pause();
          } catch (e) {
            report(e);
          }
        }
      }
    };
  }

  // src/pc.js
  var ready = dy.deferFeedReady();
  var canvas = dy.createCanvas();
  var info = typeof dy.getWindowInfo === "function" ? dy.getWindowInfo() : dy.getSystemInfoSync();
  var W = info.windowWidth;
  var H = info.windowHeight;
  var dpr = info.pixelRatio || 1;
  var snapshot = typeof dy.getSafeArea === "function" ? dy.getSafeArea() : null;
  var scene = "feed";
  var loaded = false;
  function prepare(onProgress) {
    if (loaded) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const success = () => {
        loaded = true;
        resolve();
      };
      const fail = (err) => reject(new Error((err == null ? void 0 : err.errMsg) || "服装素材包不可用"));
      const task = dy.loadSubpackage({ name: "fashion", success, fail });
      if (task && typeof task.onProgressUpdate === "function") {
        task.onProgressUpdate((e) => onProgress(Math.min(1, Number(e.progress || 0) / 100)));
      }
    });
  }
  var host = {
    canvas,
    ready: () => ready(),
    fast: true,
    prepare,
    image(path) {
      return new Promise((resolve, reject) => {
        const img = dy.createImage();
        img.onload = () => resolve(img.bitmap || img);
        img.onerror = () => reject(new Error("无法读取 " + path));
        img.src = path;
      });
    },
    async loadCards(cards, progress) {
      const pages = /* @__PURE__ */ new Map();
      const rows = await Promise.all(cards.map(async ({ id }) => {
        const page = Math.floor(id / 16);
        if (!pages.has(page)) {
          pages.set(page, this.image("fashion/sheets/" + page + ".png").then((image) => ({ image, users: 0 })));
        }
        const atlas = await pages.get(page);
        atlas.users++;
        progress();
        return [id, { atlas, sx: id % 4 * 256, sy: Math.floor(id % 16 / 4) * 256 }];
      }));
      return rows;
    },
    free(sprite) {
      if (!(sprite == null ? void 0 : sprite.atlas) || --sprite.atlas.users > 0) return;
      const img = sprite.atlas.image;
      if (typeof img.destroy === "function") img.destroy();
      else if (typeof img.close === "function") img.close();
    },
    font() {
      const family = typeof dy.loadFont === "function" ? dy.loadFont("fonts/Shop.ttf") : null;
      return family ? JSON.stringify(family) + ", sans-serif" : "sans-serif";
    },
    hover() {
    },
    ...samplePool((src) => {
      if (typeof dy.createInnerAudioContext !== "function") return null;
      const v = dy.createInnerAudioContext();
      v.src = src;
      return v;
    })
  };
  var app = startShop(host);
  function resize() {
    const viewport = { left: 0, top: 0, right: W, bottom: H };
    const safe = snapshot == null ? void 0 : snapshot.safeArea;
    const top = scene === "feed" ? Math.min(96, H * 0.12) : Math.min(65, H * 0.085);
    const bottom = Math.min(78, H * 0.106);
    const valid = safe && safe.right > safe.left && safe.bottom > safe.top;
    const safeArea = {
      left: valid ? safe.left : 0,
      right: valid ? safe.right : W,
      top: Math.max(top, valid ? safe.top : 0),
      bottom: Math.min(H - bottom, valid ? safe.bottom : H)
    };
    if (safeArea.bottom <= safeArea.top) {
      safeArea.top = top;
      safeArea.bottom = H - bottom;
    }
    const avoidAreas = ((snapshot == null ? void 0 : snapshot.avoidAreas) || []).filter((r) => r.bottom - r.top < H * 0.5);
    for (const a of avoidAreas) {
      if (a.top <= safeArea.top + 5 && a.bottom < H * 0.28) safeArea.top = Math.max(safeArea.top, a.bottom + 5);
      if (a.bottom >= safeArea.bottom - 5 && a.top > H * 0.72) safeArea.bottom = Math.min(safeArea.bottom, a.top - 6);
    }
    const regions = resolveSafeRegions(viewport, { safeArea, avoidAreas });
    const wide = W / H >= 1.16;
    app.size(W, H, Math.min(dpr, 2), {
      layout: () => wide ? landscape(regions, true) : portrait(regions, false),
      enabled: (p) => isPointInteractive(p, regions)
    });
  }
  function safeChanged(v) {
    if (!(v == null ? void 0 : v.safeArea)) return;
    snapshot = v;
    resize();
  }
  resize();
  if (typeof dy.onWindowResize === "function") dy.onWindowResize((e) => {
    if (!e.windowWidth || !e.windowHeight) return;
    W = e.windowWidth;
    H = e.windowHeight;
    if (e.pixelRatio) dpr = e.pixelRatio;
    snapshot = typeof dy.getSafeArea === "function" ? dy.getSafeArea() : null;
    resize();
  });
  if (typeof dy.onSafeAreaChange === "function") dy.onSafeAreaChange(safeChanged);
  function pointer(type, e) {
    if (type !== "move" && e.button !== void 0 && e.button !== 0) return;
    const x = e.x ?? e.clientX, y = e.y ?? e.clientY;
    if (Number.isFinite(x) && Number.isFinite(y)) app.pointer(type, { x, y });
    else app.pointer("cancel");
  }
  if (typeof dy.onMouseDown === "function") dy.onMouseDown((e) => pointer("down", e));
  if (typeof dy.onMouseMove === "function") dy.onMouseMove((e) => pointer("move", e));
  if (typeof dy.onMouseUp === "function") dy.onMouseUp((e) => pointer("up", e));
  if (typeof dy.onKeyDown === "function") dy.onKeyDown((e) => app.key(e));
  if (typeof dy.onLifecycleChange === "function") {
    dy.onLifecycleChange((state) => {
      if (state.scene !== scene) {
        scene = state.scene || "feed";
        app.pointer("cancel");
        resize();
      }
      app.show(state.visible !== false && state.type !== "hide");
    });
  } else app.show(true);
  void app.boot();
})();

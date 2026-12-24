(function (root) {
  'use strict';

  /* s: 季节 spring/summer/autumn/winter/all；d: 时辰 morning/noon/evening/all */
  var POEMS = [
    { lines: ['天意怜幽草', '人间重晚晴'], title: '晚晴', author: '李商隐', note: '今天也值得被温柔对待。', s: 'all', d: 'all' },
    { lines: ['莫道桑榆晚', '为霞尚满天'], title: '酬乐天咏老见示', author: '刘禹锡', note: '晚一点，也照样好看。', s: 'all', d: 'evening' },
    { lines: ['老骥伏枥', '志在千里'], title: '龟虽寿', author: '曹操', note: '心气在，日子就有劲。', s: 'all', d: 'morning' },
    { lines: ['采菊东篱下', '悠然见南山'], title: '饮酒', author: '陶渊明', note: '慢下来，风景就出来了。', s: 'autumn', d: 'noon' },
    { lines: ['竹杖芒鞋轻胜马', '一蓑烟雨任平生'], title: '定风波', author: '苏轼', note: '下雨也不怕，慢慢走。', s: 'spring', d: 'all' },
    { lines: ['海内存知己', '天涯若比邻'], title: '送杜少府之任蜀州', author: '王勃', note: '惦记的人，隔多远都近。', s: 'all', d: 'evening' },
    { lines: ['长风破浪会有时', '直挂云帆济沧海'], title: '行路难', author: '李白', note: '好日子会来的。', s: 'all', d: 'morning' },
    { lines: ['山重水复疑无路', '柳暗花明又一村'], title: '游山西村', author: '陆游', note: '拐个弯，常有新光景。', s: 'spring', d: 'all' },
    { lines: ['会当凌绝顶', '一览众山小'], title: '望岳', author: '杜甫', note: '站高一点，心就宽了。', s: 'all', d: 'morning' },
    { lines: ['春风得意马蹄疾', '一日看尽长安花'], title: '登科后', author: '孟郊', note: '开心的时候，就好好开心。', s: 'spring', d: 'noon' },
    { lines: ['但愿人长久', '千里共婵娟'], title: '水调歌头', author: '苏轼', note: '抬头看，月亮替我们见面。', s: 'autumn', d: 'evening' },
    { lines: ['明月松间照', '清泉石上流'], title: '山居秋暝', author: '王维', note: '安静里也有好消息。', s: 'autumn', d: 'evening' },
    { lines: ['行到水穷处', '坐看云起时'], title: '终南别业', author: '王维', note: '走不动了，就坐下来看看云。', s: 'all', d: 'noon' },
    { lines: ['小楼一夜听春雨', '深巷明朝卖杏花'], title: '临安春雨初霁', author: '陆游', note: '春雨过后，总有花开。', s: 'spring', d: 'morning' },
    { lines: ['等闲识得东风面', '万紫千红总是春'], title: '春日', author: '朱熹', note: '春天藏在平常处。', s: 'spring', d: 'morning' },
    { lines: ['落红不是无情物', '化作春泥更护花'], title: '己亥杂诗', author: '龚自珍', note: '走过的路，都在护着我们。', s: 'spring', d: 'noon' },
    { lines: ['谁言寸草心', '报得三春晖'], title: '游子吟', author: '孟郊', note: '有人惦记，是很大的福气。', s: 'all', d: 'evening' },
    { lines: ['海上生明月', '天涯共此时'], title: '望月怀远', author: '张九龄', note: '同一轮月亮，照着想念的人。', s: 'all', d: 'evening' },
    { lines: ['江南无所有', '聊赠一枝春'], title: '赠范晔', author: '陆凯', note: '一点小心意，就很暖。', s: 'spring', d: 'noon' },
    { lines: ['晚来天欲雪', '能饮一杯无'], title: '问刘十九', author: '白居易', note: '天冷了，记得喝口热的。', s: 'winter', d: 'evening' },
    { lines: ['春眠不觉晓', '处处闻啼鸟'], title: '春晓', author: '孟浩然', note: '睡个好觉，是件大事。', s: 'spring', d: 'morning' },
    { lines: ['好雨知时节', '当春乃发生'], title: '春夜喜雨', author: '杜甫', note: '该来的时候，它会来。', s: 'spring', d: 'all' },
    { lines: ['随风潜入夜', '润物细无声'], title: '春夜喜雨', author: '杜甫', note: '温柔的力量，最长久。', s: 'spring', d: 'evening' },
    { lines: ['桃花潭水深千尺', '不及汪伦送我情'], title: '赠汪伦', author: '李白', note: '有人送，有人等，真好。', s: 'spring', d: 'all' },
    { lines: ['莫愁前路无知己', '天下谁人不识君'], title: '别董大', author: '高适', note: '往前走，总有人懂你。', s: 'winter', d: 'morning' },
    { lines: ['晴空一鹤排云上', '便引诗情到碧霄'], title: '秋词', author: '刘禹锡', note: '今天也抬头看看天。', s: 'autumn', d: 'morning' },
    { lines: ['自古逢秋悲寂寥', '我言秋日胜春朝'], title: '秋词', author: '刘禹锡', note: '换个看法，秋天也很好。', s: 'autumn', d: 'noon' },
    { lines: ['一年好景君须记', '最是橙黄橘绿时'], title: '赠刘景文', author: '苏轼', note: '好时候，就在眼前。', s: 'winter', d: 'noon' },
    { lines: ['人间有味是清欢'], title: '浣溪沙', author: '苏轼', note: '清清淡淡，也是好滋味。', s: 'all', d: 'noon' },
    { lines: ['此心安处是吾乡'], title: '定风波', author: '苏轼', note: '心安的地方，就是家。', s: 'all', d: 'evening' },
    { lines: ['欲穷千里目', '更上一层楼'], title: '登鹳雀楼', author: '王之涣', note: '再走一步，就看得更远。', s: 'all', d: 'morning' },
    { lines: ['野火烧不尽', '春风吹又生'], title: '赋得古原草送别', author: '白居易', note: '慢慢来，总会再长出来。', s: 'spring', d: 'morning' },
    { lines: ['举头望明月', '低头思故乡'], title: '静夜思', author: '李白', note: '想家的时候，就给家里打个电话。', s: 'all', d: 'evening' },
    { lines: ['接天莲叶无穷碧', '映日荷花别样红'], title: '晓出净慈寺送林子方', author: '杨万里', note: '荷花开的时候，夏天正好看。', s: 'summer', d: 'noon' },
    { lines: ['黄梅时节家家雨', '青草池塘处处蛙'], title: '约客', author: '赵师秀', note: '夏夜有雨，也有蛙声。', s: 'summer', d: 'evening' },
    { lines: ['小荷才露尖尖角', '早有蜻蜓立上头'], title: '小池', author: '杨万里', note: '新长出来的，最有生气。', s: 'summer', d: 'morning' },
    { lines: ['绿树阴浓夏日长', '楼台倒影入池塘'], title: '山亭夏日', author: '高骈', note: '夏天长，正好慢慢过。', s: 'summer', d: 'noon' },
    { lines: ['晚妆初了明肌雪', '春殿嫔娥鱼贯列'], title: '玉楼春', author: '李煜', note: '热闹也是日子的一部分。', s: 'winter', d: 'evening' },
    { lines: ['墙角数枝梅', '凌寒独自开'], title: '梅花', author: '王安石', note: '冷的时候，也开得好看。', s: 'winter', d: 'morning' },
    { lines: ['千山鸟飞绝', '万径人踪灭'], title: '江雪', author: '柳宗元', note: '安静里自有骨头。', s: 'winter', d: 'noon' },
  ];

  var SEASON_CN = { spring: '春', summer: '夏', autumn: '秋', winter: '冬' };
  var DAY_CN = { morning: '晨', noon: '午', evening: '暮' };

  /* 二十四节气（近似日期，展示足够） */
  var TERMS = [
    [1, 6, '小寒'], [1, 20, '大寒'], [2, 4, '立春'], [2, 19, '雨水'],
    [3, 6, '惊蛰'], [3, 21, '春分'], [4, 5, '清明'], [4, 20, '谷雨'],
    [5, 6, '立夏'], [5, 21, '小满'], [6, 6, '芒种'], [6, 21, '夏至'],
    [7, 7, '小暑'], [7, 23, '大暑'], [8, 8, '立秋'], [8, 23, '处暑'],
    [9, 8, '白露'], [9, 23, '秋分'], [10, 8, '寒露'], [10, 23, '霜降'],
    [11, 7, '立冬'], [11, 22, '小雪'], [12, 7, '大雪'], [12, 22, '冬至'],
  ];

  function seasonOf(now) {
    var m = (now || new Date()).getMonth() + 1;
    if (m >= 3 && m <= 5) return 'spring';
    if (m >= 6 && m <= 8) return 'summer';
    if (m >= 9 && m <= 11) return 'autumn';
    return 'winter';
  }

  function daypartOf(now) {
    var h = (now || new Date()).getHours();
    if (h >= 5 && h < 11) return 'morning';
    if (h >= 11 && h < 17) return 'noon';
    return 'evening';
  }

  function termOf(now) {
    var date = now || new Date();
    var current = TERMS[TERMS.length - 1][2];
    for (var i = 0; i < TERMS.length; i += 1) {
      var month = TERMS[i][0];
      var day = TERMS[i][1];
      if (date.getMonth() + 1 > month || (date.getMonth() + 1 === month && date.getDate() >= day)) {
        current = TERMS[i][2];
      }
    }
    return current;
  }

  function dayOfYear(now) {
    var date = now || new Date();
    var start = new Date(date.getFullYear(), 0, 1);
    return Math.floor((date - start) / 86400000);
  }

  function today(base) {
    var now = base || new Date();
    var season = seasonOf(now);
    var daypart = daypartOf(now);
    var pool = POEMS.filter(function (item) {
      return (item.s === season || item.s === 'all') && (item.d === daypart || item.d === 'all');
    });
    if (!pool.length) {
      pool = POEMS.filter(function (item) { return item.s === season || item.s === 'all'; });
    }
    if (!pool.length) pool = POEMS;
    var index = (dayOfYear(now) * 7 + ['morning', 'noon', 'evening'].indexOf(daypart) * 3) % pool.length;
    return pool[index];
  }

  function card(base) {
    var now = base || new Date();
    return {
      poem: today(now),
      season: SEASON_CN[seasonOf(now)],
      daypart: DAY_CN[daypartOf(now)],
      term: termOf(now),
      dayKey: now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate(),
    };
  }

  root.Poems = { all: POEMS, today: today, card: card, termOf: termOf, seasonOf: seasonOf, daypartOf: daypartOf };
})(window);

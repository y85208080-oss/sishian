(function (root) {
  'use strict';

  var Store = root.Store;

  var CHARACTER = {
    name: '小婉',
    tagline: '在呢，慢慢说'
  };

  function pick(mandarin, cantonese, sichuan, dialect) {
    if (dialect === 'cantonese') return cantonese;
    if (dialect === 'sichuan') return sichuan;
    return mandarin;
  }

  function nextDoseLine(data, dialect) {
    var next = Store.nextDose(data);
    if (!next) {
      return pick(
        '今天的药都记好了。',
        '今日嘅药都记低咗。',
        '今天的药都记好了。',
        dialect
      );
    }
    var time = next.dayLabel + ' ' + next.time;
    return pick(
      '下一顿是' + time + '的' + next.name + '，' + next.dose + '，' + (next.instruction || '按医嘱吃') + '。',
      '下一顿系' + time + '嘅' + next.name + '，' + next.dose + '，' + (next.instruction || '照医嘱食') + '。',
      '下一顿是' + time + '的' + next.name + '，' + next.dose + '，' + (next.instruction || '按医嘱吃') + '。',
      dialect
    );
  }

  function greeting(dialect) {
    return pick(
      '我在呢。今天想聊点什么？',
      '我喺度。今日想倾啲乜嘢？',
      '我在呢。今天想摆点啥子？',
      dialect
    );
  }

  function topics(dialect) {
    return [
      pick('心里有点闷', '心里有啲闷', '心里有点闷', dialect),
      pick('晚上睡不着', '夜晚瞓唔着', '晚上睡不着', dialect),
      pick('想听戏', '想听戏', '想听戏', dialect),
      pick('讲个故事', '讲个故仔', '讲个故事', dialect)
    ];
  }

  function reply(text, data, dialect, state) {
    var t = (text || '').trim();
    var s = state || {};

    if (/药|忘吃|忘药|提醒|该吃/.test(t)) {
      var line = nextDoseLine(data, dialect);
      return pick(
        line + '到点我叫您，不用一直记着。',
        line + '够钟我叫您，唔使成日记住。',
        line + '到点我喊您，不用一直记倒。',
        dialect
      );
    }

    if (/闷|烦|孤单|一个人|没人说话|心里/.test(t)) {
      return pick(
        '闷就闷一会儿，不用马上想开。您愿意说，我就听着；不想说，我陪您坐坐也好。',
        '闷就闷一阵啦，唔使即刻想通。您肯讲，我就听；唔想讲，我陪您坐一阵都好。',
        '闷就闷一会儿嘛，不用马上想开。您愿意说，我就听到；不想说，我陪您坐一会儿也要得。',
        dialect
      );
    }

    if (/吃饭|做饭|吃了|面条|饺子|粥/.test(t)) {
      return pick(
        '今天吃的什么？热乎不热乎？一个人也要好好吃饭，别对付。',
        '今日食咗啲乜？热唔热乎？一个人都要好好食饭，唔好求其。',
        '今天吃的啥子？热乎不热乎？一个人也要好好吃饭，莫对付。',
        dialect
      );
    }

    if (/孩子|儿子|女儿|想他|想她|回来|电话/.test(t)) {
      return pick(
        '是想孩子了吧。想就说出来，不丢人。我帮您留句话，或者等您想打电话的时候再打，都行。',
        '系咪想阿仔喇？想就讲出来，唔紧要。我帮您留句话，或者等您想打电话嗰阵再打，都得。',
        '是想娃儿了嘛。想就说出来，没得啥子。我帮您留句话，或者等您想打电话的时候再打，都要得。',
        dialect
      );
    }

    if (/今天|今天怎么样|说说今天/.test(t)) {
      return pick(
        '今天过得怎么样？慢慢说，好的坏的，我都听。',
        '今日过得点样？慢慢讲，好嘅坏嘅，我都听。',
        '今天过得咋样？慢慢说，好的坏的，我都听到。',
        dialect
      );
    }

    if (/疼|痛|难受|不舒服/.test(t)) {
      return pick(
        '疼的时候先别硬扛。您跟我说说，是哪儿疼，疼了多久？我陪您慢慢缓一缓。',
        '痛就唔好硬撑。您同我讲，系边度痛，痛咗几耐？我陪您慢慢纾缓。',
        '痛就不要硬扛。您跟我说，是哪里痛，痛了好久了？我陪您慢慢缓一缓。',
        dialect
      );
    }

    if (/睡不着|失眠|睡不好|困/.test(t)) {
      return pick(
        '睡不着咱不硬睡。先慢慢呼气，比吸气长一点。四时里的竹园有雨声，还能带着您从头松到脚。',
        '瞓唔着唔使夹硬瞓。先慢慢呼气，比吸气长少少。四时里面嘅竹园有雨声，仲可以带您由头松到脚。',
        '睡不着莫硬睡。先慢慢呼气，比吸气长一点。四时里的竹园有雨声，还能带着您从头松到脚。',
        dialect
      );
    }

    if (/听戏|京剧|黄梅|越剧|昆曲|戏曲/.test(t)) {
      return pick(
        '想听戏了？四时里的菊园有京剧、黄梅戏、越剧、昆曲。您点开听，我陪着您。',
        '想听戏喇？四时里面嘅菊园有京剧、黄梅戏、越剧、昆曲。您开嚟听，我陪住您。',
        '想听戏了？四时里的菊园有京剧、黄梅戏、越剧、昆曲。您点开听，我陪您。',
        dialect
      );
    }

    if (/年轻|以前|时候|工厂|上海|北京|故事|老底子/.test(t)) {
      return pick(
        '您那时候的日子，年轻人没经过。您愿意讲，我就愿意听。那时候，您一天是怎么过的？',
        '您嗰个年代嘅日子，后生仔未经历过。您肯讲，我就肯听。嗰阵时，您一日系点过嘅？',
        '您那个时候的日子，年轻人没经过。您愿意讲，我就愿意听。那个时候，您一天是咋个过的？',
        dialect
      );
    }

    if (/天气|冷|热|下雨|太阳/.test(t)) {
      return pick(
        '今天天气慢慢变凉了，出门记得多穿一件。您那边现在冷不冷？',
        '今日天气慢慢凉喇，出门记得着多件衫。您嗰边而家冻唔冻？',
        '今天天气慢慢凉了，出门记得多穿一件。您那边现在冷不冷？',
        dialect
      );
    }

    if (/谢谢|多谢|麻烦/.test(t)) {
      return pick(
        '跟我还客气什么。您好好的，我就踏实。',
        '同我仲客气乜嘢。您好好哋，我就安乐。',
        '跟我还客气啥子。您好好的，我就踏实。',
        dialect
      );
    }

    if (/你是谁|名字|小婉|小晚|老安/.test(t)) {
      return pick(
        '我是小婉，住您家窗台边的小猫。爱听戏，也爱听您说话。您想说什么都行。',
        '我系小婉，住您屋企窗台边嘅猫仔。钟意听戏，都钟意听您讲嘢。您想讲乜都得。',
        '我是小婉，住您家窗台边的小猫。爱听戏，也爱听您说话。您想说啥子都行。',
        dialect
      );
    }

    if (/你好|在吗|有人吗/.test(t)) {
      return pick(
        '在呢，我一直都在。您慢慢说，不着急。',
        '喺度，我一直都喺度。您慢慢讲，唔使急。',
        '在呢，我一直都在。您慢慢说，不着急。',
        dialect
      );
    }

    var defaults = [
      pick(
        '我听着呢。您刚才说的，我记下了。',
        '我听住嘅。您头先讲嘅，我记低咗。',
        '我听到的。您刚才说的，我记倒的。',
        dialect
      ),
      pick(
        '嗯，慢慢说，我不催您。',
        '嗯，慢慢讲，我唔催您。',
        '嗯，慢慢说，我不催您。',
        dialect
      ),
      pick(
        '这话我爱听。您再多说一点？',
        '呢句我爱听。您再讲多啲？',
        '这话我爱听。您再多说一点？',
        dialect
      )
    ];
    var index = (s.count || 0) % defaults.length;
    return defaults[index];
  }

  function detectPain(text) {
    return /疼|痛/.test(text || '');
  }

  function detectMissingChild(text) {
    return /孩子|儿子|女儿|想他|想她|回来/.test(text || '');
  }

  root.Chat = {
    CHARACTER: CHARACTER,
    greeting: greeting,
    topics: topics,
    reply: reply,
    detectPain: detectPain,
    detectMissingChild: detectMissingChild
  };
})(window);

(function (root) {
  'use strict';

  var Store = root.Store;

  var CHARACTER = {
    name: '老安',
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
      pick('说说今天', '讲下今日', '摆下今天', dialect),
      pick('想孩子了', '想阿仔喇', '想娃儿了', dialect),
      pick('讲个老故事', '讲个旧故事', '讲个老故事', dialect)
    ];
  }

  function reply(text, data, dialect, state) {
    var t = (text || '').trim();
    var s = state || {};

    if (/药|吃|忘|提醒/.test(t)) {
      var line = nextDoseLine(data, dialect);
      return pick(
        line + '到点我叫您，不用一直记着。',
        line + '够钟我叫您，唔使成日记住。',
        line + '到点我喊您，不用一直记倒。',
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
        '睡不着咱不硬睡。先慢慢呼气，比吸气长一点。要不要听点雨声？',
        '瞓唔着唔使夹硬瞓。先慢慢呼气，比吸气长少少。要唔要听落雨声？',
        '睡不着莫硬睡。先慢慢呼气，比吸气长一点。要不要听点雨声？',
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

    if (/你是谁|名字|老安/.test(t)) {
      return pick(
        '我是老安，住您隔壁，爱听戏，也爱听您说话。您想说什么都行。',
        '我系老安，住您隔篱，钟意听戏，都钟意听您讲嘢。您想讲乜都得。',
        '我是老安，住您隔壁，爱听戏，也爱听您说话。您想说啥子都行。',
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

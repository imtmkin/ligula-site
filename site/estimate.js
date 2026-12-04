/* 概算見積り — たらればボード / イベント受付
   単価はすべてここに集めてある。変えるときはこの RATE だけを触る。
   正本は maimai_os/ligula/pricing.md。片方だけ直すとずれる。

   たらればボードは 2026-12-04 に作り直した（今井）。積み上げ式も中間プランも廃止し、2段だけにした。
   考え方: ソフトだけなら原価はほぼゼロで、人が動く分が原価。
   だから自分で回す「セルフ」を安く切り出し、人が立つ「おまかせ」は下げない。
   中間（設定だけ代行して当日は遠隔で見守る）は、何を買ったのかが曖昧なので置かない。
   **単位は開催1日。1イベントではない。**
   ボードの数字の出どころはアプリの Liguri_board/src/lib/plans.ts（LP・申し込み・Stripe が見る）。
   受付の単価は 2026-11-08 に確定。 */

var RATE = {
  board: {
    self: 9800,           /* セルフ 開催1日。ソフトだけ。全機能。カード決済で即日発行 */
    managed: 73000,       /* おまかせ 開催1日。設計・設定代行・QRポップ・当日スタッフ1人の常駐・結果レポート */
    selfDays: 14,         /* セルフでボードを触れる日数。料金の単位ではなく、準備と結果確認のための猶予 */
    bigGuests: 3000       /* これを超えたら個別見積り。立つ人数を増やす相談になるため */
  },
  event: {
    design: 40000,        /* 受付の流れの設計 */
    staff: 20000,         /* 1人1日・8時間まで */
    over: 2500,           /* 8時間を超えた分 1人1時間あたり */
    photo: 25000,         /* 写真の記録 1日あたり */
    report: 20000,        /* 事後レポート */
    board: 9800,          /* たらればボードを付ける。セルフの単価（開催1日）にそろえる（2026-12-04。受付の日は人がすでに現地にいるので、足すのはソフトの分だけ） */
    gear: 15000           /* 受付机まわりの手配 1日あたり。画面(サイネージ)は含まない。2026-11-08 に「サイネージ」を外した */
  }
};

var yen = function (n) { return n.toLocaleString('ja-JP') + '円'; };

/* 入力を読む。足りない値は既定値に寄せる */
function readForm(form) {
  var v = {};
  Array.prototype.forEach.call(form.querySelectorAll('input'), function (el) {
    if (el.type === 'checkbox') { v[el.name] = el.checked; }
    else if (el.type === 'radio') { if (el.checked) { v[el.name] = el.value; } }
    else {
      var n = parseInt(el.value, 10);
      if (isNaN(n) || n < 0) { n = parseInt(el.getAttribute('min'), 10) || 0; }
      var max = parseInt(el.getAttribute('max'), 10);
      if (!isNaN(max) && n > max) { n = max; }
      v[el.name] = n;
    }
  });
  return v;
}

/* 明細を組む。戻り値は { rows: [{name, qty, amount}], total, notes: [] } */
var BUILD = {
  board: function (v) {
    var r = RATE.board, rows = [], notes = [], days = v.days > 0 ? v.days : 1;

    if (v.plan === 'managed') {
      rows.push({ name: 'おまかせ', qty: '開催' + days + '日', amount: r.managed * days });
      notes.push('問いかけとカテゴリの設計、設定の代行、QRポップのデザインまでこちらで持ちます。当日はスタッフが1人、イベントスタッフとして会場に常駐し、来場者に声をかけて投稿を集めます。終わったら結果レポートをお送りします。');
      notes.push('会場までの交通費は実費で別途いただきます。');
    } else {
      rows.push({ name: 'セルフ', qty: '開催' + days + '日', amount: r.self * days });
      notes.push('ソフトだけをお渡しします。問いかけの作成も当日の運用も主催者さまご自身で。お申し込みのその場からお使いいただけます。');
      notes.push('ボードを触れるのは発行から' + r.selfDays + '日間です。前もって設定し、終わってから結果を見るための猶予で、料金の単位ではありません。');
    }

    notes.push('どちらも開催1日ぶんの料金です。2日間の催しなら2日分をいただきます。');
    if (v.guests > r.bigGuests) {
      notes.push('来場' + r.bigGuests.toLocaleString('ja-JP') + '人を超える催しは、立つ人数を増やすご相談になりますので、個別にお見積りします。この金額は目安としてご覧ください。');
    }
    notes.push('モニターは主催者さまでのご用意が前提です。機材の貸し出しも手配の代行もしていませんが、何をどこで借りればよいかのご相談には、費用をいただかずにお答えします。');
    return { rows: rows, notes: notes };
  },

  event: function (v) {
    var r = RATE.event, rows = [], notes = [];
    if (v.design) { rows.push({ name: '受付の流れの設計', qty: '一式', amount: r.design }); }

    rows.push({
      name: '当日のスタッフ',
      qty: v.people + '人 × ' + v.days + '日',
      amount: r.staff * v.people * v.days
    });
    if (v.hours > 8) {
      rows.push({
        name: '8時間を超える分',
        qty: v.people + '人 × ' + v.days + '日 × ' + (v.hours - 8) + '時間',
        amount: r.over * v.people * v.days * (v.hours - 8)
      });
    }
    if (v.photo)  { rows.push({ name: '写真の記録', qty: v.days + '日', amount: r.photo * v.days }); }
    if (v.gear)   { rows.push({ name: '受付机まわりの手配', qty: v.days + '日', amount: r.gear * v.days }); }
    if (v.board)  { rows.push({ name: 'たらればボードを付ける', qty: '一式', amount: r.board }); }
    if (v.report) { rows.push({ name: '事後レポート', qty: '1本', amount: r.report }); }

    notes.push('現地までの交通費は実費で別途いただきます。');
    if (v.guests > 0 && v.people * 200 < v.guests) {
      notes.push('来場' + v.guests.toLocaleString('ja-JP') + '人なら、' +
                 Math.ceil(v.guests / 200) + '人ほどが目安です。人数を増やすと列が短くなります。');
    }
    return { rows: rows, notes: notes };
  }
};

function estimate() {
  var form = document.getElementById('estform');
  if (!form || !BUILD[form.dataset.est]) { return; }

  var kind = form.dataset.est;
  var slip = document.getElementById('estrows');
  var totalEl = document.getElementById('esttotal');
  var noteEl = document.getElementById('estnotes');
  var key = 'ligula-est-' + kind;
  var last = { rows: [], total: 0, notes: [] };

  function draw() {
    var v = readForm(form);
    var out = BUILD[kind](v);
    var total = out.rows.reduce(function (s, row) { return s + row.amount; }, 0);
    var html = '';

    out.rows.forEach(function (row) {
      html += '<div class="slip__row"><span>' + row.name +
              '</span><i>…………………………</i><span>' + yen(row.amount) + '</span></div>' +
              '<div class="slip__qty">' + row.qty + '</div>';
    });
    slip.innerHTML = html;
    totalEl.textContent = yen(total);
    noteEl.innerHTML = out.notes.map(function (n) { return '<p>' + n + '</p>'; }).join('');

    last = { rows: out.rows, total: total, notes: out.notes, v: v };
    try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* 使えない端末では保存しないだけ */ }
  }

  /* 前回の入力を戻す */
  try {
    var saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved) {
      Array.prototype.forEach.call(form.querySelectorAll('input'), function (el) {
        if (!(el.name in saved)) { return; }
        if (el.type === 'checkbox') { el.checked = !!saved[el.name]; }
        else if (el.type === 'radio') { el.checked = (saved[el.name] === el.value); }
        else { el.value = saved[el.name]; }
      });
    }
  } catch (e) { /* 壊れていたら既定値のまま */ }

  form.addEventListener('input', draw);
  form.addEventListener('change', draw);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  draw();

  /* 仮発注。メールの本文に明細を書いて開く。送信は本人の操作 */
  var send = document.getElementById('estsend');
  if (!send) { return; }
  send.addEventListener('click', function () {
    var title = kind === 'board' ? 'たらればボード' : 'イベント受付';
    var lines = ['【' + title + '】概算の仮発注', ''];

    lines.push('■ 入力した内容');
    Array.prototype.forEach.call(form.querySelectorAll('input'), function (el) {
      var label = el.closest('label');
      var name = label ? (label.querySelector('b') || label.querySelector('span')).textContent.trim() : el.name;
      if (el.type === 'checkbox') { lines.push('・' + name + '：' + (el.checked ? 'はい' : 'いいえ')); }
      else if (el.type === 'radio') { if (el.checked) { lines.push('・プラン：' + name); } }
      else { lines.push('・' + name + '：' + el.value + (el.dataset.unit || '')); }
    });

    lines.push('', '■ 概算の明細');
    last.rows.forEach(function (row) { lines.push('・' + row.name + '（' + row.qty + '）　' + yen(row.amount)); });
    lines.push('　合計（税別）　' + yen(last.total));

    if (last.notes.length) { lines.push('', '■ 備考'); last.notes.forEach(function (n) { lines.push('・' + n); }); }

    lines.push('', '■ こちらから記入してください',
               '・催しの名称：', '・開催日：', '・会場：', '・ご担当者のお名前：', '・お電話番号：', '', '・ご要望：', '');
    lines.push('※ この金額は画面上の概算です。正式なお見積もりではありません。');

    location.href = 'mailto:info@ligula.jp?subject=' +
      encodeURIComponent('【仮発注】' + title + 'の概算（' + yen(last.total) + '）') +
      '&body=' + encodeURIComponent(lines.join('\n'));
  });
}

document.addEventListener('DOMContentLoaded', estimate);

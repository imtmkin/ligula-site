/* 概算見積り — たらればボード / イベント受付
   単価はすべてここに集めてある。変えるときはこの RATE だけを触る。
   正本は maimai_os/ligula/pricing.md。片方だけ直すとずれる。

   たらればボードは 2026-12-04 にプラン制へ作り直した（今井）。
   積み上げ式（基本料＋規模加算＋レポート）は廃止。
   考え方: ソフトだけなら原価はほぼゼロで、人が動く分が原価。
   だから自分で回す「セルフ」を安く切り出し、人が動く「おまかせ」は下げない。
   ボードの数字の出どころはアプリの Liguri_board/src/lib/plans.ts（LP・申し込み・Stripe が見る）。
   受付の単価は 2026-11-08 に確定。 */

var RATE = {
  board: {
    self: 9800,           /* セルフ 1イベント・14日間。全機能。カード決済で即日発行 */
    selfDays: 14,         /* セルフで受付が開いている日数（表示と結果レポートは過ぎても残る） */
    pass: 29800,          /* セルフ年間パス 1年・回数の制限なし */
    managed: 48000,       /* おまかせ 1イベント。打ち合わせ・設定代行・QRポップ・当日の見守り・結果レポート */
    onsite: 25000,        /* 当日の現地運用 1日あたり。おまかせへの加算 */
    guests: [             /* 規模の加算。人が動く分なので、おまかせにだけかかる */
      { upto: 1000, add: 0,     label: '来場1,000人まで' },
      { upto: 3000, add: 10000, label: '来場1,000人超' },
      { upto: 1e9,  add: 30000, label: '来場3,000人超' }
    ]
  },
  event: {
    design: 40000,        /* 受付の流れの設計 */
    staff: 20000,         /* 1人1日・8時間まで */
    over: 2500,           /* 8時間を超えた分 1人1時間あたり */
    photo: 25000,         /* 写真の記録 1日あたり */
    report: 20000,        /* 事後レポート */
    board: 9800,          /* たらればボードを付ける。セルフの単価にそろえる（2026-12-04。受付の日は人がすでに現地にいるので、足すのはソフトの分だけ） */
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
    var r = RATE.board, rows = [], notes = [], step = null, i;

    if (v.plan === 'pass') {
      rows.push({ name: 'セルフ年間パス', qty: '1年・回数の制限なし', amount: r.pass });
      notes.push('年に2回以上やる主催者さま向けです。期間中は回数の制限がありません。おまかせへの切り替えは、いつでも承ります。');
    } else if (v.plan === 'managed') {
      rows.push({ name: 'おまかせ', qty: '1イベント', amount: r.managed });

      for (i = 0; i < r.guests.length; i++) {
        if (v.guests <= r.guests[i].upto) { step = r.guests[i]; break; }
      }
      if (step && step.add > 0) {
        rows.push({ name: '規模の加算', qty: step.label, amount: step.add });
      }
      if (v.onsite) {
        rows.push({ name: '当日の現地運用', qty: v.days + '日', amount: r.onsite * v.days });
        notes.push('現地までの交通費は実費で別途いただきます。');
      }
      notes.push('30分の打ち合わせから始めます。問いかけとカテゴリの作成、設定の代行、QRポップのデザイン、当日の見守り、事後の結果レポートまで含みます。');
    } else {
      rows.push({ name: 'セルフ', qty: '1イベント・' + r.selfDays + '日間', amount: r.self });
      notes.push('お申し込みのその場でお使いいただけます。' + r.selfDays + '日を過ぎると受付が閉じますが、会場での表示と結果レポートは残ります。');
      if (v.onsite) {
        notes.push('当日の現地運用は人が入るご依頼ですので、「おまかせ」で承ります。上のプランを切り替えてください。');
      }
      if (v.guests > 1000) {
        notes.push('セルフはカード決済の定額で、規模の加算はかかりません。');
      }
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

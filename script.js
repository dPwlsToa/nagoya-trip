// 환율: 1엔 = 몇 원인지. 바뀌면 이 숫자만 고치면 돼요.
var RATE = 9.5;

document.getElementById("rate").textContent = RATE;

// data-yen이 붙은 금액 옆에 원화를 붙여 보여 줘요.
var items = document.querySelectorAll("[data-yen]");
for (var i = 0; i < items.length; i++) {
  var yen = Number(items[i].getAttribute("data-yen"));
  var man = Math.round((yen * RATE) / 10000);
  var won = document.createElement("small");
  won.className = "won";
  won.textContent = "약 " + man + "만 원";
  items[i].appendChild(won);
}

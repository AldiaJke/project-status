const ids = window.analyticsIds;
function loadScript(url) {
  const script = document.createElement("script");
  script.async = true;
  script.src = url;
  document.head.append(script);
}
if (ids.metrika) {
  window.ym = function () { (ym.a ||= []).push(arguments); };
  ym.l = Date.now();
  loadScript("https://mc.yandex.ru/metrika/tag.js");
  ym(ids.metrika, "init", {clickmap:true, trackLinks:true, accurateTrackBounce:true});
}
if (ids.ga4) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", ids.ga4);
  loadScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ids.ga4));
}
if (ids.vk) {
  window._tmr = window._tmr || [];
  _tmr.push({id:ids.vk,type:"pageView",start:Date.now()});
  loadScript("https://top-fwz1.mail.ru/js/code.js");
}
function track(name) {
  if (ids.metrika) ym(ids.metrika,"reachGoal",name);
  if (ids.ga4) gtag("event",name);
  if (ids.vk) _tmr.push({type:"reachGoal",id:ids.vk,goal:name});
}
let answered = false;
for (const button of document.querySelectorAll("[data-answer]")) {
  button.onclick = () => {
    for (const choice of document.querySelectorAll("[data-answer]")) choice.setAttribute("aria-pressed",String(choice === button));
    document.querySelector("#feedback").textContent = button.dataset.answer === "access"
      ? "Верно. Без стенда тестирование стоит. Назначьте владельца доступа и договоритесь, к какому часу он снимет блокировку."
      : "Иконку можно поправить параллельно. Сначала узнайте, кто откроет доступ к стенду: от этого зависит начало тестирования.";
    if (!answered) track("case_answer");
    answered = true;
  };
}
document.querySelector("#program").ontoggle = event => {
  if (event.currentTarget.open) track("program_open");
};
document.querySelector("#download").onclick = () => track("board_download");
document.querySelector("#course").onclick = () => track("course_click");

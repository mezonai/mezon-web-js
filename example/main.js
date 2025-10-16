import "./style.css";
import javascriptLogo from "./javascript.svg";
import viteLogo from "/vite.svg";
import { MezonWebViewEvent, MezonAppEvent } from "../src/webview/types";
import { setupCounter } from "./counter.js";

document.querySelector("#app").innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Hello Vite!</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite logo to learn more
    </p>
  </div>
`;

window.Mezon.WebView.postEvent(MezonWebViewEvent.PING);
window.Mezon.WebView.onEvent(MezonWebViewEvent.PONG, (event, eventData) => {
  console.log("Event:", event);
  console.log("EventData:", eventData);
});

window.Mezon.WebView.postEvent(MezonWebViewEvent.SEND_BOT_ID, { appId: "1975539057135980544" });
window.Mezon.WebView.onEvent(MezonAppEvent.USER_HASH_INFO, (event, eventData) => {
  console.log("Event:", event);
  console.log("User Info:", eventData);
});

setupCounter(document.querySelector("#counter"), (counter) => {
  window.Mezon.WebView.postEvent("COUNTER", { counter });
});

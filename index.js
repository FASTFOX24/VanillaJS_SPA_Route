require("./css/style.css");

const { initialRoutes, historyRouterPush } = require("./router");

const historyAppDiv = document.querySelector("#history-app");

initialRoutes(historyAppDiv);

window.onload = () => {
  const historyLinker = document.querySelectorAll("span.history");

  historyLinker.forEach((el) => {
    el.addEventListener("click", (evt) => {
      const pathName = evt.target.getAttribute("route");

      historyRouterPush(pathName, historyAppDiv);
    });
  });
};

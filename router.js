const homeTemplate = require("./pages/home.hbs");
const aboutTemplate = require("./pages/about.hbs");

const Home = homeTemplate();
const About = aboutTemplate();

const routes = {
  "/": Home,
  "/home": Home,
  "/about": About,
};

function renderHTML(el, route) {
  el.innerHTML = route;
}

function initialRoutes(el) {
  renderHTML(el, routes["/"]);
  window.onpopstate = () => renderHTML(el, routes[window.location.pathname]);
}

function historyRouterPush(pathName, el) {
  window.history.pushState({}, pathName, window.location.origin + pathName);
  renderHTML(el, routes[pathName]);
}

module.exports = {
  initialRoutes,
  historyRouterPush,
};
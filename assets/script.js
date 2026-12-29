document.documentElement.classList.add("js");
var $ = function (s, e) {
    return (e || document).querySelector(s);
  },
  reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
var V = [
  ["🌿", "Responsabilidade ambiental"],
  ["🤝", "União e espírito de equipa"],
  ["🌳", "Respeito pela natureza"],
  ["💪", "Compromisso"],
  ["🎓", "Disciplina"],
  ["❤️", "Solidariedade"],
  ["🙋", "Participação"],
  ["💡", "Criatividade e inovação"],
];
$("#vals").innerHTML = V.map(function (v, i) {
  return (
    '<div class="card val rv" style="--i:' +
    i +
    '"><div class="ic" aria-hidden="true">' +
    v[0] +
    "</div><h3>" +
    v[1] +
    "</h3></div>"
  );
}).join("");
var A = [
  [
    "📖",
    "Educação Ambiental",
    "Promover conhecimentos e atitudes que incentivem o respeito pela natureza e a utilização responsável dos recursos naturais.",
  ],
  [
    "📣",
    "Sensibilização Ambiental",
    "Realizar campanhas e ações de sensibilização para alertar a população sobre os problemas ambientais.",
  ],
  [
    "♻️",
    "Gestão de Resíduos",
    "Incentivar a redução, reutilização e separação dos resíduos, promovendo comunidades mais limpas.",
  ],
  [
    "💧",
    "Proteção dos Recursos Naturais",
    "Promover a conservação da água, do solo, da vegetação e da biodiversidade.",
  ],
  [
    "🌡️",
    "Mudanças Climáticas",
    "Desenvolver iniciativas de informação e sensibilização sobre as alterações climáticas e os seus impactos.",
  ],
  [
    "🚀",
    "Criação e Desenvolvimento de Projetos",
    "Identificar problemas ambientais, pesquisar soluções e desenvolver projetos que transformem as comunidades.",
  ],
];
$("#areasG").innerHTML = A.map(function (a, i) {
  return (
    '<article class="card rv" style="--i:' +
    i +
    '"><div class="ic" aria-hidden="true">' +
    a[0] +
    "</div><h3>" +
    a[1] +
    "</h3><p>" +
    a[2] +
    "</p></article>"
  );
}).join("");
var T = [
  ["🗣️", "Mesas-redondas sobre questões ambientais"],
  ["🎤", "Palestras de educação ambiental"],
  ["🧹", "Campanhas de limpeza"],
  ["💬", "Debates mensais sobre temas ambientais"],
  ["🛠️", "Criação e desenvolvimento de projetos"],
  ["🏘️", "Campanhas de sensibilização comunitária"],
  ["🔁", "Continuidade e acompanhamento de projetos"],
  ["🧑‍🤝‍🧑", "Educação e participação juvenil"],
];
$("#acts").className = "grid g4";
$("#acts").innerHTML = T.map(function (a, i) {
  return (
    '<div class="card val rv" style="--i:' +
    i +
    '"><div class="ic" aria-hidden="true">' +
    a[0] +
    "</div><h3>" +
    a[1] +
    "</h3></div>"
  );
}).join("");
var O = {
  lid: [
    "Liderança",
    "Orientação geral da comunidade, coordenação das atividades, acompanhamento dos departamentos e tomada de decisões importantes.",
  ],
  sec: [
    "Secretaria",
    "Organização administrativa, elaboração de atas, registo das reuniões, documentação e acompanhamento financeiro, incluindo a tesouraria.",
  ],
  com: [
    "Departamento de Comunicação e Marketing",
    [
      "Divulgação das atividades da JEVA",
      "Gestão das redes sociais",
      "Criação de cartazes e conteúdos informativos",
      "Promoção da imagem da comunidade",
      "Registo e divulgação das ações realizadas",
    ],
  ],
  fis: [
    "Departamento de Fiscalização e Disciplina",
    [
      "Acompanhar a participação dos membros",
      "Verificar o cumprimento das responsabilidades",
      "Promover a disciplina e a organização",
      "Identificar dificuldades no funcionamento interno",
      "Incentivar o respeito pelas normas da comunidade",
    ],
  ],
  pes: [
    "Departamento de Pesquisa e Desenvolvimento",
    [
      "Identificar problemas ambientais e pesquisar soluções",
      "Criar e desenvolver projetos ambientais",
      "Elaborar propostas de intervenção nas comunidades",
      "Desenvolver campanhas de sensibilização",
      "Propor novas iniciativas para a comunidade",
    ],
  ],
  eve: [
    "Departamento de Eventos e Protocolo",
    [
      "Planificar e organizar eventos da JEVA",
      "Organizar palestras e mesas-redondas",
      "Coordenar a receção de convidados",
      "Tratar do protocolo e das cerimónias",
      "Acompanhar a logística dos eventos",
    ],
  ],
};
var nodes = document.querySelectorAll(".node");
function show(k) {
  var o = O[k];
  nodes.forEach(function (n) {
    n.setAttribute("aria-expanded", n.dataset.k === k);
  });
  $("#det").innerHTML =
    "<h3>" +
    o[0] +
    "</h3>" +
    (typeof o[1] === "string"
      ? "<p>" + o[1] + "</p>"
      : '<p style="margin:0">Responsável por:</p><ul>' +
        o[1]
          .map(function (x) {
            return "<li>" + x + "</li>";
          })
          .join("") +
        "</ul>");
}
nodes.forEach(function (n) {
  n.onclick = function () {
    show(n.dataset.k);
  };
});
show("lid");
var bg = $("#bg"),
  mn = $("#mn");
bg.onclick = function () {
  var o = mn.classList.toggle("open");
  bg.setAttribute("aria-expanded", o);
  bg.textContent = o ? "✕" : "☰";
};
mn.onclick = function (e) {
  if (e.target.tagName === "A") {
    mn.classList.remove("open");
    bg.textContent = "☰";
    bg.setAttribute("aria-expanded", false);
  }
};
function count(el) {
  var n = +el.dataset.count,
    t = 0;
  if (reduce) {
    el.textContent = n;
    return;
  }
  el.textContent = 0;
  var id = setInterval(function () {
    t++;
    el.textContent = t;
    if (t >= n) clearInterval(id);
  }, 900 / n);
}
var io = new IntersectionObserver(
  function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        var c = e.target.querySelector("[data-count]");
        if (c) count(c);
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".rv").forEach(function (e) {
  io.observe(e);
});
var fl = document.querySelectorAll(".fl"),
  tick = false;
if (!reduce)
  addEventListener(
    "scroll",
    function () {
      if (tick) return;
      tick = true;
      requestAnimationFrame(function () {
        var y = scrollY;
        if (y < 1200)
          fl.forEach(function (f) {
            f.style.transform = "translateY(" + y * f.dataset.s + "px)";
          });
        tick = false;
      });
    },
    { passive: true },
  );
$("#join").addEventListener("click", function (e) {
  if (this.getAttribute("href") === "[A PREENCHER]") e.preventDefault();
});

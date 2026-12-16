import './style.css';

(function () {
        "use strict";
        var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var finePointer = window.matchMedia("(pointer: fine)").matches;

        /* Header state + scroll progress + git line */
        var header = document.getElementById("siteHeader");
        var progress = document.getElementById("progress");
        var steps = document.getElementById("steps");
        var ticking = false;

        function onScroll() {
          var y = window.scrollY || 0;
          header.classList.toggle("scrolled", y > 24);
          var max = document.documentElement.scrollHeight - window.innerHeight;
          progress.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
          if (steps) {
            var r = steps.getBoundingClientRect();
            var vh = window.innerHeight;
            var p = (vh * 0.72 - r.top) / Math.max(r.height, 1);
            p = Math.max(0, Math.min(p, 1));
            steps.style.setProperty("--git", reduced ? 1 : p);
          }
          ticking = false;
        }
        window.addEventListener("scroll", function () {
          if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
        }, { passive: true });
        onScroll();

        /* Reveal on scroll */
        var revealEls = document.querySelectorAll(".reveal");
        if ("IntersectionObserver" in window && !reduced) {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
            });
          }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
          revealEls.forEach(function (el) { io.observe(el); });
        } else {
          revealEls.forEach(function (el) { el.classList.add("in"); });
        }

        /* Step activation */
        var stepEls = document.querySelectorAll(".step");
        if ("IntersectionObserver" in window) {
          var sio = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) e.target.classList.add("active");
            });
          }, { threshold: 0.55 });
          stepEls.forEach(function (el) { sio.observe(el); });
        } else {
          stepEls.forEach(function (el) { el.classList.add("active"); });
        }

        /* Scramble decode on section labels */
        var GLYPHS = "!<>-_\\/[]{}=+*^?#";
        function scramble(el) {
          var finalText = el.getAttribute("aria-label") || el.textContent;
          if (reduced) { el.textContent = finalText; return; }
          var frame = 0;
          var total = 26;
          var timer = window.setInterval(function () {
            frame++;
            var out = "";
            for (var i = 0; i < finalText.length; i++) {
              var revealAt = (i / finalText.length) * total * 0.75;
              if (finalText[i] === " " || frame > revealAt + 5) out += finalText[i];
              else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            }
            el.textContent = out;
            if (frame >= total) { window.clearInterval(timer); el.textContent = finalText; }
          }, 34);
        }
        var scrambleEls = document.querySelectorAll(".scramble");
        if ("IntersectionObserver" in window && !reduced) {
          var scio = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) { scramble(e.target); scio.unobserve(e.target); }
            });
          }, { threshold: 0.6 });
          scrambleEls.forEach(function (el) { scio.observe(el); });
        }

        /* Typing cycle */
        var typed = document.getElementById("typedWord");
        var words = ["vender", "organizar pedidos", "agendar", "atender"];
        if (typed && !reduced) {
          var wi = 0, ci = words[0].length, deleting = true;
          function typeTick() {
            var word = words[wi];
            if (deleting) {
              ci--;
              typed.textContent = word.slice(0, ci);
              if (ci === 0) {
                deleting = false;
                wi = (wi + 1) % words.length;
                window.setTimeout(typeTick, 320);
                return;
              }
              window.setTimeout(typeTick, 42);
            } else {
              word = words[wi];
              ci++;
              typed.textContent = word.slice(0, ci);
              if (ci === word.length) {
                deleting = true;
                window.setTimeout(typeTick, 1900);
                return;
              }
              window.setTimeout(typeTick, 78);
            }
          }
          window.setTimeout(typeTick, 2100);
        }

        /* IDE tabs */
        var CODE = {
          negocio: {
            status: "presença + operação no mesmo projeto",
            lines: [
              '<span class="tok-kw">const</span> negocio <span class="tok-punc">=</span> <span class="tok-punc">{</span>',
              '  <span class="tok-prop">presenca</span><span class="tok-punc">:</span> <span class="tok-str">"site + conteúdo"</span><span class="tok-punc">,</span>',
              '  <span class="tok-prop">operacao</span><span class="tok-punc">:</span> <span class="tok-str">"sistema + automação"</span><span class="tok-punc">,</span>',
              '  <span class="tok-prop">atendimento</span><span class="tok-punc">:</span> <span class="tok-str">"organizado"</span><span class="tok-punc">,</span>',
              '<span class="tok-punc">};</span>',
              '',
              '<span class="tok-fn">deploy</span><span class="tok-punc">(</span>negocio<span class="tok-punc">);</span>',
              '<span class="tok-com">// pronto para vender e operar melhor</span>'
            ]
          },
          conteudo: {
            status: "constância e clareza, sem post solto",
            lines: [
              '<span class="tok-com"># presença do negócio</span>',
              '',
              '<span class="tok-punc">-</span> <span class="tok-prop">social media</span> <span class="tok-punc">→</span> <span class="tok-str">constância</span>',
              '<span class="tok-punc">-</span> <span class="tok-prop">vídeo</span> <span class="tok-punc">→</span> <span class="tok-str">clareza</span>',
              '<span class="tok-punc">-</span> <span class="tok-prop">conteúdo</span> <span class="tok-punc">→</span> <span class="tok-str">confiança</span>',
              '',
              '<span class="tok-com">sem depender de post solto</span>',
              '<span class="tok-com">quando sobra tempo.</span>'
            ]
          },
          automacao: {
            status: "menos tarefa manual, mais rotina leve",
            lines: [
              '<span class="tok-punc">{</span>',
              '  <span class="tok-prop">"pedidos"</span><span class="tok-punc">:</span> <span class="tok-str">"organizados"</span><span class="tok-punc">,</span>',
              '  <span class="tok-prop">"agenda"</span><span class="tok-punc">:</span> <span class="tok-str">"sob controle"</span><span class="tok-punc">,</span>',
              '  <span class="tok-prop">"atendimento"</span><span class="tok-punc">:</span> <span class="tok-str">"sem gargalo"</span><span class="tok-punc">,</span>',
              '  <span class="tok-prop">"ia"</span><span class="tok-punc">:</span> <span class="tok-kw">true</span>',
              '<span class="tok-punc">}</span>',
              '',
              '<span class="tok-com">// a rotina trabalhando por você</span>'
            ]
          }
        };
        var ideCode = document.getElementById("ideCode");
        var ideStatus = document.getElementById("ideStatus");
        function renderCode(key) {
          var data = CODE[key];
          if (!data || !ideCode) return;
          ideCode.classList.remove("play");
          ideCode.innerHTML = data.lines.map(function (line, i) {
            return '<span class="ln"><span class="num">' + (i + 1) + "</span>" + (line || " ") + "</span>";
          }).join("");
          ideStatus.textContent = data.status;
          void ideCode.offsetWidth;
          ideCode.classList.add("play");
        }
        renderCode("negocio");
        document.querySelectorAll(".ide-tab").forEach(function (tab) {
          tab.addEventListener("click", function () {
            document.querySelectorAll(".ide-tab").forEach(function (t) {
              t.setAttribute("aria-selected", t === tab ? "true" : "false");
            });
            renderCode(tab.getAttribute("data-code"));
          });
        });

        /* Hero parallax + IDE tilt */
        var hero = document.querySelector(".hero");
        var ide = document.getElementById("ide");
        if (hero && finePointer && !reduced) {
          var layers = hero.querySelectorAll("[data-parallax]");
          hero.addEventListener("pointermove", function (ev) {
            var r = hero.getBoundingClientRect();
            var nx = (ev.clientX - r.left) / r.width - 0.5;
            var ny = (ev.clientY - r.top) / r.height - 0.5;
            layers.forEach(function (el) {
              var depth = parseFloat(el.getAttribute("data-parallax")) || 0;
              el.style.translate = (nx * depth) + "px " + (ny * depth) + "px";
            });
            if (ide) {
              ide.style.transform =
                "rotateY(" + (nx * 5) + "deg) rotateX(" + (-ny * 5) + "deg)";
            }
          });
          hero.addEventListener("pointerleave", function () {
            layers.forEach(function (el) { el.style.translate = "0px 0px"; });
            if (ide) ide.style.transform = "";
          });
        }

        /* Magnetic buttons */
        if (finePointer && !reduced) {
          document.querySelectorAll(".magnetic").forEach(function (btn) {
            btn.addEventListener("pointermove", function (ev) {
              var r = btn.getBoundingClientRect();
              var dx = ev.clientX - (r.left + r.width / 2);
              var dy = ev.clientY - (r.top + r.height / 2);
              btn.style.transform = "translate(" + dx * 0.14 + "px," + dy * 0.22 + "px)";
            });
            btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
          });
        }

        /* Marquee: duplicate track for seamless loop */
        var track = document.getElementById("marqueeTrack");
        if (track && !reduced) track.innerHTML += track.innerHTML;

        /* Services explorer */
        var SERVICES = {
          landing: {
            kicker: "Frente 1 · Tecnologia",
            title: "Landing pages e sites",
            desc: "Uma página clara para apresentar o que você vende e levar o visitante direto para a conversa — sem depender só do perfil no Instagram.",
            tags: ["apresentação", "confiança", "chamada para ação"],
            rows: [["clareza", 92], ["velocidade", 84], ["conversão", 78]],
            note: "<b>→</b> visitante entende e chama no direct"
          },
          lojas: {
            kicker: "Frente 1 · Tecnologia",
            title: "Lojas virtuais",
            desc: "Sua vitrine aberta o tempo todo, com produtos organizados e o pedido chegando de forma estruturada, não perdido no meio das mensagens.",
            tags: ["catálogo", "pedidos", "vitrine 24h"],
            rows: [["catálogo", 88], ["pedidos", 82], ["organização", 90]],
            note: "<b>→</b> pedido organizado, sem retrabalho"
          },
          sistemas: {
            kicker: "Frente 1 · Tecnologia",
            title: "Sistemas de gestão",
            desc: "A operação do negócio em um lugar só: pedidos, agenda e atendimento sob controle, em vez de planilhas e conversas espalhadas.",
            tags: ["pedidos", "agenda", "controle"],
            rows: [["controle", 94], ["agenda", 86], ["rotina", 80]],
            note: "<b>→</b> operação visível em um painel só"
          },
          apps: {
            kicker: "Frente 1 · Tecnologia",
            title: "Aplicativos",
            desc: "Quando o negócio pede uma experiência própria no celular do cliente — ou da sua equipe — construída sob medida para o seu caso.",
            tags: ["sob medida", "celular", "experiência própria"],
            rows: [["experiência", 90], ["praticidade", 85], ["presença", 79]],
            note: "<b>→</b> seu negócio na tela do cliente"
          },
          automacoes: {
            kicker: "Frente 1 · Tecnologia",
            title: "Automações e integrações com IA",
            desc: "Tarefas repetitivas de atendimento e rotina rodando sozinhas, com as ferramentas do negócio conversando entre si.",
            tags: ["atendimento", "integrações", "IA aplicada"],
            rows: [["tempo livre", 93], ["resposta", 87], ["rotina leve", 84]],
            note: "<b>→</b> menos tarefa manual no seu dia"
          },
          social: {
            kicker: "Frente 2 · Conteúdo",
            title: "Gestão de redes sociais",
            desc: "Presença com constância e clareza: o negócio aparecendo de forma planejada, sem depender de post solto quando sobra tempo.",
            tags: ["constância", "planejamento", "clareza"],
            rows: [["constância", 91], ["clareza", 86], ["presença", 83]],
            note: "<b>→</b> perfil ativo e fácil de entender"
          },
          video: {
            kicker: "Frente 2 · Conteúdo",
            title: "Videomaking",
            desc: "Vídeo para mostrar o negócio em movimento: o que você faz, como faz e por que o cliente pode confiar.",
            tags: ["bastidores", "apresentação", "confiança"],
            rows: [["impacto", 89], ["confiança", 88], ["alcance", 81]],
            note: "<b>→</b> o negócio visto, não só descrito"
          }
        };
        var preview = document.getElementById("preview");
        var previewInner = document.getElementById("previewInner");
        function renderService(key, animate) {
          var s = SERVICES[key];
          if (!s) return;
          document.getElementById("previewKicker").textContent = s.kicker;
          document.getElementById("previewTitle").textContent = s.title;
          document.getElementById("previewDesc").textContent = s.desc;
          document.getElementById("previewTags").innerHTML = s.tags.map(function (t) {
            return "<span>" + t + "</span>";
          }).join("");
          document.getElementById("mockRows").innerHTML = s.rows.map(function (row) {
            return '<div class="mock-row"><span class="lbl">' + row[0] +
              '</span><span class="mock-track"><span class="mock-fill" data-w="' + row[1] +
              '" style="display:block"></span></span></div>';
          }).join("");
          document.getElementById("mockNote").innerHTML = s.note;
          if (animate && !reduced) {
            previewInner.classList.remove("swap");
            void previewInner.offsetWidth;
            previewInner.classList.add("swap");
          }
          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(function () {
              preview.querySelectorAll(".mock-fill").forEach(function (fill) {
                fill.style.width = fill.getAttribute("data-w") + "%";
              });
            });
          });
        }
        renderService("landing", false);
        document.querySelectorAll(".menu-item").forEach(function (item) {
          item.addEventListener("click", function () {
            document.querySelectorAll(".menu-item").forEach(function (i) {
              i.setAttribute("aria-selected", i === item ? "true" : "false");
            });
            renderService(item.getAttribute("data-service"), true);
          });
        });
        if (preview && finePointer && !reduced) {
          preview.addEventListener("pointermove", function (ev) {
            var r = preview.getBoundingClientRect();
            preview.style.setProperty("--mx", ((ev.clientX - r.left) / r.width * 100) + "%");
            preview.style.setProperty("--my", ((ev.clientY - r.top) / r.height * 100) + "%");
          });
        }

        /* FAQ accordion */
        document.querySelectorAll(".qa").forEach(function (qa) {
          var btn = qa.querySelector(".qa-btn");
          var body = qa.querySelector(".qa-body");
          btn.addEventListener("click", function () {
            var isOpen = qa.classList.contains("open");
            document.querySelectorAll(".qa.open").forEach(function (other) {
              other.classList.remove("open");
              other.querySelector(".qa-btn").setAttribute("aria-expanded", "false");
              other.querySelector(".qa-body").style.maxHeight = "0px";
            });
            if (!isOpen) {
              qa.classList.add("open");
              btn.setAttribute("aria-expanded", "true");
              body.style.maxHeight = body.scrollHeight + "px";
            }
          });
        });
      })();

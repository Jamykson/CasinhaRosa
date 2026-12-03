"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect } from "react";
import ReservaCalc from "./ReservaCalc";
import { initLanding } from "@/lib/landing-motion";

const WA_RESERVA =
  "https://wa.me/5584988857367?text=Ol%C3%A1%2C%20Casinha%20Rosa!%20Quero%20reservar%20o%20ch%C3%A1%20da%20tarde.";
const WA_OLA = "https://wa.me/5584988857367?text=Ol%C3%A1%2C%20Casinha%20Rosa!";
const INSTAGRAM = "https://www.instagram.com/casinharosanatal/";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=Av.+Gov.+Jos%C3%A9+Varela%2C+2775%2C+Capim+Macio%2C+Natal+RN";

const CAPITULOS = [
  ["A barraquinha", 'Tudo começou numa barraca de rua: Aky Cupcakes, "e outras delícias". Cupcakes na vitrine e muita gente perguntando pela receita.'],
  ["Encomendas feitas em casa", "Cakepops de encomenda saindo da cozinha de casa, com touca, avental e o primeiro uniforme estampado de cupcakes."],
  ["A família inteira na cozinha", "Todo mundo foi virando confeiteiro. As crianças viraram ajudantes e os garotos-propaganda mais lindos do planeta."],
  ["Festas e a primeira grande encomenda", "Festas de criança com muitos cupcakes, e um embrião do que viria: minicupcakes embalados um a um para um casamento."],
  ["Pintando a barraca", "Um ano antes de inaugurar a loja, a barraquinha ganhou tinta nova. Era trabalhar para construir."],
  ["A Casinha Rosa", "Hoje é casa de chá e café em Capim Macio: mesas postas com louças especiais, flores naturais e quitutes do dia."],
];

const DELICIAS = [
  { img: "/CasinhaRosa/img/cappuccino.jpg", alt: "Cappuccino em xícara com pires", nome: "Cappuccino Delícia", preco: "R$ 18,19", txt: "100 ml com calda de chocolate, chantilly e raspas de chocolate." },
  { img: "/CasinhaRosa/img/tricolor.jpg", alt: "Café com leite em xícara azul", nome: "Café Tricolor", preco: "R$ 18,73", txt: "100 ml com leite condensado, chantilly, raspas de chocolate e canela." },
  { img: "/CasinhaRosa/img/cha.jpg", alt: "Xícara de chá com flores sobre a mesa", nome: "Chá quente", preco: "R$ 17,12", txt: "150 ml, servido na louça da casa. Sabores conforme disponibilidade." },
  { img: "/CasinhaRosa/img/carrot.jpg", alt: "Fatia de bolo de cenoura com cobertura", nome: "Carrotcake", preco: "do dia", txt: "Bolo de cenoura americano com nozes, especiarias e cobertura de cream cheese frosting." },
  { img: "/CasinhaRosa/img/cupcakes.jpg", alt: "Cupcakes com cobertura rosa e cereja", nome: "Cupcakes", preco: "do dia", txt: "O doce que começou na barraquinha continua na vitrine, ao lado de empadas douradas e coxinhas." },
];

const GELADOS = [
  ["Affogato 250 ml", "R$ 29,96"],
  ["Frappuccino 200 ml", "R$ 26,75"],
  ["Milkshake com borda", "R$ 29,96"],
  ["Taça Brownie", "R$ 26,75"],
  ["Taça Paixão", "R$ 27,82"],
];

const PASSOS = [
  ["Escolha o Menu Mini", "Individual, R$ 60 por pessoa, com quitutes doces, salgados e bebidas."],
  ["Chame no WhatsApp", "(84) 98885-7367. Mínimo de 2 pessoas."],
  ["Pague via Pix", "Pagamento integral no ato da reserva, com pelo menos 1 dia de antecedência."],
  ["É só chegar", "Mesa posta com louças especiais e flores naturais esperando por você."],
];

const NUMEROS = [
  { to: "17.2", dec: "1", suf: " mil", txt: "17,2 mil", p: "pessoas acompanham a casinha no Instagram" },
  { to: "4330", dec: "0", txt: "4.330", p: "publicações de quitutes, mesas e encontros" },
  { to: "6", dec: "0", txt: "6", p: "dias por semana de portas abertas, das 14h às 20h" },
  { to: "60", dec: "0", pre: "R$ ", txt: "R$ 60", p: "por pessoa no Menu Mini do chá da tarde" },
];

function CupcakeLogo(props) {
  return (
    <svg viewBox="0 0 40 44" aria-hidden="true" {...props}>
      <path d="M8 24h24l-3 17H11z" fill="#efb4c4" stroke="#3b1f25" strokeWidth="2" strokeLinejoin="round" />
      <path d="M6 24c-3-1-2-6 2-6-1-4 4-6 6-4 0-5 12-5 12 0 3-2 7 0 6 4 4 0 4 5 1 6z" fill="#fff6f4" stroke="#3b1f25" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="20" cy="9" r="4.5" fill="#c41840" stroke="#3b1f25" strokeWidth="2" />
    </svg>
  );
}

export default function LandingPage() {
  useEffect(() => initLanding(), []);

  return (
    <>
      <div id="progress" aria-hidden="true" />

      <div id="intro" aria-hidden="true">
        <svg viewBox="0 0 200 230">
          <path className="ln liner" pathLength="1" d="M48 128 L152 128 L139 210 L61 210 Z" />
          <path className="ln st" pathLength="1" style={{ "--t": ".15s", "--d": ".22s" }} d="M68 130 L74 208" />
          <path className="ln st" pathLength="1" style={{ "--t": ".15s", "--d": ".27s" }} d="M86 130 L89 208" />
          <path className="ln st" pathLength="1" style={{ "--t": ".15s", "--d": ".31s" }} d="M100 130 L100 208" />
          <path className="ln st" pathLength="1" style={{ "--t": ".15s", "--d": ".36s" }} d="M114 130 L111 208" />
          <path className="ln st" pathLength="1" style={{ "--t": ".15s", "--d": ".4s" }} d="M132 130 L126 208" />
          <path className="ln fr" pathLength="1" d="M40 128 C26 122 30 100 50 102 C44 84 66 76 78 86 C80 66 120 64 124 86 C138 76 158 86 150 102 C170 102 174 124 160 128 Z" />
          <path className="ln fr2" pathLength="1" style={{ "--t": ".19s", "--d": ".68s" }} d="M64 104 C80 96 120 96 138 104" />
          <path className="ln stem" pathLength="1" style={{ "--t": ".15s", "--d": ".75s" }} d="M104 54 C108 42 116 34 128 30" />
          <circle className="ln cherry" pathLength="1" cx="100" cy="64" r="14" />
        </svg>
      </div>

      <header className="nav" id="nav">
        <a className="brand" href="#hero" aria-label="Casinha Rosa, início">
          <CupcakeLogo />
          Casinha Rosa
        </a>
        <a className="btn magnetic" href={WA_RESERVA} target="_blank" rel="noopener">
          <span className="lbl">
            Reservar <span className="long">no WhatsApp</span>
          </span>
        </a>
      </header>

      <main>
        <section id="hero">
          <img className="ph" src="/CasinhaRosa/img/hero-1600.webp" srcSet="/CasinhaRosa/img/hero-900.webp 900w, /img/hero-1600.webp 1600w" sizes="100vw" alt="Mesa posta com bules floridos, xícaras e quitutes de chá da tarde" fetchPriority="high" />
          <canvas id="sprinkles" aria-hidden="true" />
          <div className="hero-in">
            <h1 id="hero-title">Casinha Rosa</h1>
            <p className="sub" id="hero-sub">Chá e café em Capim Macio, Natal.</p>
            <div className="hero-meta">
              <a className="btn light magnetic" href="#reserva">
                <span className="lbl">Ver o Chá da tarde</span>
              </a>
              <p className="info">
                <b>Segunda a sábado, 14h às 20h</b>Av. Gov. José Varela, 2775
              </p>
            </div>
          </div>
        </section>

        <section id="historia" aria-labelledby="h-hist">
          <div className="hist-stage wrap">
            <div className="hist-head">
              <div>
                <p className="kicker">Nossa história</p>
                <h2 id="h-hist">
                  Da barraquinha
                  <br />à casinha
                </h2>
              </div>
              <p className="chap" aria-hidden="true">
                <span id="chapNum">1</span>
                <small>de 6</small>
              </p>
            </div>
            <div className="hist-fig">
              <svg id="roadSvg" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                <path id="road-bg" d="M40 300 C160 300 170 120 290 120 S420 320 520 300 S600 90 720 100 S860 300 960 220" />
                <path id="road" d="M40 300 C160 300 170 120 290 120 S420 320 520 300 S600 90 720 100 S860 300 960 220" />
                {/* As paradas são desenhadas pelo script (lib/landing-motion.js), conforme o formato da tela. */}
                <g id="stops" />
                <g id="traveler">
                  <path d="M-16 2h32l-4 22h-24z" fill="#efb4c4" stroke="#3b1f25" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M-19 2c-4-1-3-8 3-8-2-6 5-9 8-6 0-7 16-7 16 0 4-3 10 0 8 6 6 0 6 7 1 8z" fill="#fff6f4" stroke="#3b1f25" strokeWidth="2.5" strokeLinejoin="round" />
                  <circle cx="0" cy="-17" r="6" fill="#c41840" stroke="#3b1f25" strokeWidth="2.5" />
                </g>
              </svg>
            </div>
            <div className="caps" id="caps">
              {CAPITULOS.map(([t, p]) => (
                <div className="cap" key={t}>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="delicias" aria-labelledby="h-del">
          <div className="del-pin">
            <div className="wrap del-head">
              <div>
                <p className="kicker">Delícias diárias</p>
                <h2 id="h-del">Do balcão para a sua xícara</h2>
              </div>
              <p className="lead">Cafés, chás e doces do cardápio da casa, todos os dias da semana.</p>
            </div>
            <div className="track-outer">
              <div className="track" id="track">
                {DELICIAS.map((d) => (
                  <article className="card" key={d.nome}>
                    <div className="imgbox">
                      <img src={d.img} alt={d.alt} />
                    </div>
                    <div className="tx">
                      <div className="row">
                        <h3>{d.nome}</h3>
                        <span className="price">{d.preco}</span>
                      </div>
                      <p>{d.txt}</p>
                    </div>
                  </article>
                ))}
                <article className="card menu">
                  <h3>Gelados da casa</h3>
                  <ul>
                    {GELADOS.map(([n, v]) => (
                      <li key={n}>
                        <span>{n}</span>
                        <span>{v}</span>
                      </li>
                    ))}
                  </ul>
                  <a className="btn light magnetic" href={INSTAGRAM} target="_blank" rel="noopener">
                    <span className="lbl">Cardápio completo</span>
                  </a>
                </article>
              </div>
            </div>
            <p className="wrap note">
              Valores do cardápio publicado no Instagram da casa. Confirme preços e disponibilidade pelo WhatsApp. Fotos ilustrativas.
            </p>
          </div>
        </section>

        <section id="reserva" aria-labelledby="h-res">
          <div className="res-stage">
            <div className="steps">
              <p className="kicker">Chá da tarde · Menu Mini</p>
              <h2 id="h-res">Sua mesa posta em quatro passos</h2>
              {PASSOS.map(([b, s], i) => (
                <div className={i === 0 ? "step on" : "step"} key={b}>
                  <span className="n">{i + 1}</span>
                  <div>
                    <b>{b}</b>
                    <span>{s}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="phone-box">
              <div className="phone" aria-label="Exemplo de conversa de reserva no celular" role="img">
                <div className="screen">
                  <div className="scr-top">
                    <span className="av">
                      <svg width="18" height="20" viewBox="0 0 40 44" aria-hidden="true">
                        <path d="M8 24h24l-3 17H11z" fill="#efb4c4" />
                        <path d="M6 24c-3-1-2-6 2-6-1-4 4-6 6-4 0-5 12-5 12 0 3-2 7 0 6 4 4 0 4 5 1 6z" fill="#fff6f4" />
                        <circle cx="20" cy="9" r="4.5" fill="#c41840" />
                      </svg>
                    </span>
                    <div>
                      <b>Casinha Rosa</b>
                      <small>Chá e Café · online</small>
                    </div>
                  </div>
                  <div className="chat" id="chat">
                    <div className="msg them menu" data-s="0">
                      <h4>Menu Mini · R$ 60/pessoa</h4>
                      <ul>
                        <li>Mini bolinho, brigadeiro e mini brownie</li>
                        <li>Sanduíche de lombo, mini coxinhas, mini quiche e mini croissants</li>
                        <li>Água saborizada + blend Ehtempodechá ou café coado São Braz à vontade</li>
                      </ul>
                    </div>
                    <div className="msg me" data-s="1">
                      Oi! Quero reservar o chá da tarde para 2 pessoas no sábado.
                    </div>
                    <div className="msg them" data-s="2">
                      Que alegria! O pagamento é integral via Pix, no ato da reserva, com 1 dia de antecedência.
                      <br />
                      <span className="pix">Pix · R$ 120,00</span>
                    </div>
                    <div className="msg ok" data-s="3">
                      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="12" r="11" fill="#c41840" />
                        <path d="M7 12.5l3.2 3L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
                      </svg>
                      Reserva confirmada. A mesa fica posta com flores naturais.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="wrap calc-wrap">
            <ReservaCalc />
          </div>
        </section>

        <section className="band-text" aria-hidden="true">
          <div className="line a">
            chá <i>·</i> café <i>·</i> cupcakes <i>·</i> conversa <i>·</i> chá <i>·</i> café <i>·</i> cupcakes <i>·</i>
          </div>
          <div className="line b">carrotcake · empadas · coxinhas · affogato · carrotcake · empadas ·</div>
        </section>

        <section id="numeros" aria-labelledby="h-num">
          <div className="wrap">
            <p className="kicker">A casinha em números</p>
            <h2 id="h-num">Uma casa pequena, uma mesa cheia</h2>
            <div className="nums">
              {NUMEROS.map((n) => (
                <div className="num" key={n.p}>
                  <div className="v" data-to={n.to} data-dec={n.dec} data-pre={n.pre} data-suf={n.suf}>
                    {n.txt}
                  </div>
                  <p>{n.p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="feedbacks" aria-labelledby="h-fb">
          <div className="wrap fb">
            <div className="fb-photo">
              <img src="/CasinhaRosa/img/pour.jpg" alt="Chá sendo servido de um bule florido" loading="lazy" />
            </div>
            <div>
              <p className="kicker">Quem veio, conta</p>
              <h2 id="h-fb" style={{ marginBottom: 28 }}>
                Chá, conversa e reencontro
              </h2>
              <blockquote>
                “Chá da tarde na Casinha Rosa: simplesmente maravilhoso! Tudo perfeito!”
                <cite>@anapaulacacho, nos destaques da casa</cite>
              </blockquote>
              <blockquote>
                “Se melhorasse estragava, de tão perfeito que estava.”
                <cite>Mensagem de cliente para a Jo, depois do chá da tarde</cite>
              </blockquote>
              <p className="lead" style={{ maxWidth: "48ch" }}>
                Aberta ao público, a casinha também recebe eventos e lançamentos sob reserva, com parceiros como:
              </p>
              <div className="tags">
                <span className="tag">@ehtempodecha</span>
                <span className="tag">@antiguidadepotiguar</span>
                <span className="tag">@fiotha_aconchego</span>
              </div>
            </div>
          </div>
        </section>

        <section id="final" aria-labelledby="h-final">
          <div className="flood" id="flood" />
          <div className="inner">
            <p className="kicker" style={{ color: "var(--rosa)" }}>
              #vempracasinharosa
            </p>
            <h2 id="h-final">Vem pra Casinha Rosa</h2>
            <p className="lead">Um café no meio da tarde ou um chá com as amigas. A mesa está posta.</p>
            <div className="ctas">
              <a className="btn light magnetic" href={WA_OLA} target="_blank" rel="noopener">
                <span className="lbl">Falar no WhatsApp</span>
              </a>
              <a
                className="btn ghost magnetic"
                style={{ "--fg": "var(--leite)", boxShadow: "inset 0 0 0 2px var(--leite)", "--fill": "var(--choco)" }}
                href={MAPS}
                target="_blank"
                rel="noopener"
              >
                <span className="lbl">Como chegar</span>
              </a>
            </div>
            <div className="final-info">
              <div>
                <b>Endereço</b>Av. Gov. José Varela, 2775
                <br />
                Capim Macio, Natal/RN
              </div>
              <div>
                <b>Horário</b>Segunda a sábado
                <br />
                das 14h às 20h
              </div>
              <div>
                <b>Contato</b>WhatsApp (84) 98885-7367
                <br />
                <a href={INSTAGRAM} target="_blank" rel="noopener">
                  @casinharosanatal
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p>Casinha Rosa · Chá e Café · Natal/RN. Informações reunidas do perfil @casinharosanatal.</p>
          <p>
            Fotos ilustrativas (Unsplash): mesa de chá e chá servido de Bronty Woodard; cappuccino de allison griffith; café de
            Jeremy Yap; xícara de chá de Anna Teodoro; carrotcake de Orkun Orcan; cupcakes de Sara Cervera.{" "}
            <a href="https://unsplash.com/license" target="_blank" rel="noopener">
              Licença Unsplash
            </a>
            .
          </p>
        </div>
      </footer>
    </>
  );
}

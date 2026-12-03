"use client";

import { useState } from "react";

const PRECO_POR_PESSOA = 60;
const WHATSAPP = "5584988857367";

export default function ReservaCalc() {
  const [pessoas, setPessoas] = useState(2);
  const total = "R$ " + (pessoas * PRECO_POR_PESSOA).toLocaleString("pt-BR");
  const href =
    `https://wa.me/${WHATSAPP}?text=` +
    encodeURIComponent(`Olá, Casinha Rosa! Quero reservar o chá da tarde (Menu Mini) para ${pessoas} pessoas.`);

  return (
    <div className="calc" id="calc">
      <span className="lbl2">Quantas pessoas vêm para o chá?</span>
      <div className="qty">
        <button type="button" id="minus" aria-label="Menos uma pessoa" onClick={() => setPessoas((p) => Math.max(2, p - 1))}>
          −
        </button>
        <output id="qty" aria-live="polite">{pessoas}</output>
        <button type="button" id="plus" aria-label="Mais uma pessoa" onClick={() => setPessoas((p) => Math.min(20, p + 1))}>
          +
        </button>
      </div>
      <span className="total" id="total">{total}</span>
      <a className="btn magnetic" id="reserveBtn" href={href} target="_blank" rel="noopener">
        <span className="lbl">Reservar</span>
      </a>
    </div>
  );
}

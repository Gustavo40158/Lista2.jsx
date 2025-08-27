import "./Carrinho.css";
import React, { useState } from "react";

export default function Carrinho() {
  const [itens, setCarrinho] = useState(0);

  function adicionarItem() {
    setCarrinho(itens + 1)
  }

  function removerItem() {
    if (itens > 0)
    setCarrinho(itens - 1)
  }


  //Crie uma função para remover um item ao carrinho validando para não deixar ficar negativo

  return (
    <div className="carrinho-container">
      <span className="icone">🛒</span>
      <div className="controle">
        <button className="btn" onClick={removerItem}>-</button>
        <span className="valor">{itens}</span>
        <button className="btn" onClick={adicionarItem} >+</button>
      </div>
    </div>
  );
}
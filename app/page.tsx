import React from 'react';

const numeros = Array.from({ length: 50 }, (_, i) => i + 1);

function Moedas() {
  const moedas = [
    { x: 8, y: 40, r: 34, simbolo: '$' },
    { x: 70, y: 108, r: 42, simbolo: '$' },
    { x: 163, y: 75, r: 38, simbolo: '$' },
    { x: 222, y: 118, r: 39, simbolo: '$' },
    { x: 300, y: 108, r: 39, simbolo: '$' },
    { x: 385, y: 105, r: 43, simbolo: '$' },
    { x: 443, y: 43, r: 34, simbolo: '₽' },
  ];

  return (
    <svg
      viewBox="0 0 450 165"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full h-[165px] overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {moedas.map((moeda, i) => (
        <g key={i}>
          {/* Corpo da moeda */}
          <circle
            cx={moeda.x}
            cy={moeda.y}
            r={moeda.r}
            fill="#020d16"
            stroke="#E9C43C"
            strokeWidth="3.5"
          />

          {/* Contorno interno */}
          <circle
            cx={moeda.x}
            cy={moeda.y}
            r={moeda.r - 7}
            stroke="#E9C43C"
            strokeWidth="1.8"
          />

          {/* Símbolo centralizado */}
          <text
            x={moeda.x}
            y={moeda.y + moeda.r * 0.32}
            textAnchor="middle"
            fill="#E9C43C"
            fontSize={moeda.r * 1.45}
            fontWeight="400"
            fontFamily="Arial, sans-serif"
          >
            {moeda.simbolo}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function PixRecheado() {
  return (
    <main className="min-h-screen w-full bg-[#020d16] flex justify-center items-center p-0 sm:p-6">
      <section className="relative w-full max-w-[450px] min-h-screen aspect-[450/800] overflow-hidden bg-[#020d16] text-white">
        {/* Cabeçalho */}
        <div className="absolute top-[4.5%] left-0 w-full text-center">
          <h1 className="text-[27vw] sm:text-[132px] leading-[0.85] tracking-[-7px] font-black">
            PIX
          </h1>

          {/* Faixa RECHEADO */}
          <div className="relative mx-auto mt-1 w-[88%] -rotate-[3deg]">
            <div className="absolute inset-0 bg-[#242424] -skew-x-6" />
            <div className="absolute inset-y-1 left-[-8px] right-[-8px] bg-[#292929]/80 -rotate-1" />

            <div className="relative py-2 text-center">
              <span
                className="text-[#ffdc39] text-[clamp(27px,8vw,43px)] font-black italic tracking-[2px]"
                style={{ fontFamily: 'Impact, sans-serif' }}
              >
                Célula Ágape
              </span>
            </div>
          </div>
        </div>

        {/* Chamada */}
        <div className="absolute top-[33.5%] left-0 w-full text-center">
          <p className="text-[clamp(22px,7.8vw,38px)] leading-[1.15] font-normal tracking-[-1px]">
            CONCORRA A UM
          </p>

          <p className="text-[clamp(22px,7.8vw,38px)] leading-[1.15] font-normal tracking-[-1px]">
            PIX DE <span className="text-[#ffdb35]">R$500</span>
          </p>
        </div>

        {/* Grade de números */}
        <div className="absolute top-[47.8%] left-[9%] w-[82%]">
          <div className="grid grid-cols-10 border-[4px] border-white bg-white gap-[3px]">
            {numeros.map((numero) => (
              <div
                key={numero}
                className="aspect-square bg-[#111820] flex items-center justify-center text-[#f9d735] font-medium text-[clamp(11px,3.4vw,17px)]"
              >
                {numero}
              </div>
            ))}
          </div>
        </div>

        {/* Valor */}
        <div className="absolute top-[73.7%] left-0 w-full text-center">
          <p className="text-[clamp(15px,4.8vw,22px)] tracking-[-0.7px]">
            VALOR POR NÚMERO: R$10,00
          </p>
        </div>

        {/* Data do sorteio */}
        <div className="absolute top-[79%] left-[9%] w-[82%] bg-white text-[#171717] text-center py-[7px]">
          <p className="text-[clamp(16px,5.1vw,23px)] font-black tracking-[-0.5px]">
            DATA DO SORTEIO: 12/12
          </p>
        </div>

        {/* Moedas decorativas */}
        <Moedas />
      </section>
    </main>
  );
}

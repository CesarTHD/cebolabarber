"use client";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  // EXIBIÇÃO — MESMA FUNÇÃO DA OUTRA TELA
  const formatPhoneForDisplay = (value) => {
    const v = value.replace(/\D/g, "");

    if (v.length <= 2) return v;
    if (v.length <= 7) return `${v.slice(0, 2)} ${v.slice(2)}`;
    return `${v.slice(0, 2)} ${v.slice(2, 7)}-${v.slice(7, 11)}`;
  };

  // NORMALIZAÇÃO — MESMA FUNÇÃO DA OUTRA TELA
  const normalizeForSending = (raw) => {
    let v = raw.replace(/\D/g, "");

    // Remove 55 internacional
    if (v.startsWith("55")) v = v.slice(2);

    // 8 dígitos → adiciona 619
    if (v.length === 8) {
      return "619" + v;
    }

    // 9 dígitos → adiciona 61
    if (v.length === 9) {
      return "61" + v;
    }

    // 10 dígitos → adiciona 9 depois do DDD
    if (v.length === 10) {
      const ddd = v.slice(0, 2);
      const number = v.slice(2);
      return ddd + "9" + number;
    }

    // 11 dígitos → já está completo
    if (v.length === 11) {
      return v;
    }

    // Se vier menor que 8 → assume 61 + 9
    if (v.length < 8) {
      let number = v;
      if (!number.startsWith("9")) number = "9" + number;
      return "61" + number;
    }

    // Mais de 11 → corta
    return v.slice(0, 11);
  };



  const handleSubmit = async () => {
    setError("");

    if (!name.trim() || !phone.trim()) {
      setError("Preencha nome e telefone.");
      return;
    }

    const normalized = normalizeForSending(phone);

    // if (normalized.length !== 11 || normalized[2] !== "9") {
    //   setError("Número de WhatsApp inválido. Use DDD + 9.");
    //   return;
    // }

    console.log("Enviando:", {
      name,
      phone: normalized,
    });
  };


  return (
    <div className="flex justify-center items-center">
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black relative max-w-96 h-96">

        <img
          src="https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyGVfCUom6AyV6a4sXNOMj4v2P1JuYWy30Q7Z4DihpfG5pLUyh4khLWnRsWGQ9vFaV98QYJOfaMiDi_Wjen2zERTrLE1pNMdVgEhX7vItVTl8T62jgKQ2IL_YmQk1Ajm54VCv7q=s680-w680-h510-rw"
          width={400}
        />

        <div className="absolute flex flex-col items-center bg-black/80 w-full h-[400px] p-10">
          <p className="text-2xl font-bold">Fila da Barbearia</p>
          <p className="text-sm my-2">
            Olá! Atualmente estamos com{" "}
            <span className="font-bold text-base">7 pessoas na fila</span>.
            Caso queira entrar, diga seu nome e WhatsApp.
          </p>

          <div className="flex flex-col gap-6 items-center my-4 w-full">
            <input
              type="text"
              placeholder="Nome"
              className="border-b w-full leading-10 outline-0 border-white/20 focus:border-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Whatsapp"
              className="border-b w-full leading-10 outline-0 border-white/20 focus:border-white"
              value={formatPhoneForDisplay(phone)}
              onChange={(e) => {
                const onlyNumbers = e.target.value.replace(/\D/g, "");
                setPhone(onlyNumbers);
              }}
            />
          </div>

          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}

          <button
            className="mt-4 border py-2 px-4 cursor-pointer hover:bg-white/30 rounded-2xl transition-all"
            onClick={handleSubmit}
          >
            Entrar na fila
          </button>
        </div>
      </div>
    </div>
  );
}

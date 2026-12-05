
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector("#menu-toggle");
  const linksMenu = document.querySelectorAll(".nav-links a");

  linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
      if (menu) {
        menu.checked = false;
      }
    });
  });

  const formulario = document.querySelector(".formulario");

  if (formulario) {
    const nome = document.querySelector("#nome");
    const email = document.querySelector("#email");
    const cep = document.querySelector("#cep");
    const assunto = document.querySelector("#assunto");
    const mensagem = document.querySelector("#mensagem");

    [nome, email, cep, assunto, mensagem].forEach((campo) => {
      if (campo) {
        campo.required = true;
      }
    });

    const botaoEnviar = formulario.querySelector("button");
    botaoEnviar.type = "submit";

    const respostaFormulario = document.createElement("p");
    respostaFormulario.classList.add("form-feedback");
    respostaFormulario.setAttribute("role", "status");
    respostaFormulario.setAttribute("aria-live", "polite");

    formulario.appendChild(respostaFormulario);

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      respostaFormulario.textContent = "";
      respostaFormulario.style.color = "#234f3b";

      if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
      }

      respostaFormulario.textContent =
        "Mensagem preenchida com sucesso! Obrigado pelo interesse em ajudar o Patas do Bem.";

      respostaFormulario.style.background = "#e9f0e8";
      respostaFormulario.style.padding = "12px";
      respostaFormulario.style.borderRadius = "10px";

      formulario.classList.add("formulario-enviado");
      formulario.reset();
    });
  }

  const campoCep = document.querySelector("#cep");

  if (campoCep) {
    campoCep.addEventListener("blur", async () => {
      const cep = campoCep.value.replace(/\D/g, "");

      const logradouro = document.querySelector("#logradouro");
      const bairro = document.querySelector("#bairro");
      const cidade = document.querySelector("#cidade");
      const estado = document.querySelector("#estado");
      const feedbackCep = document.querySelector("#cep-feedback");

      campoCep.value = cep.replace(/^(\d{5})(\d{3})$/, "$1-$2");

      if (!cep) {
        feedbackCep.textContent = "";
        return;
      }

      if (cep.length !== 8) {
        feedbackCep.textContent = "Informe um CEP válido com 8 números.";
        return;
      }

      feedbackCep.textContent = "Consultando endereço...";

      try {
        const resposta = await fetch(
          `https://viacep.com.br/ws/${cep}/json/`
        );

        if (!resposta.ok) {
          throw new Error("Falha na consulta.");
        }

        const dados = await resposta.json();

        if (dados.erro) {
          throw new Error("CEP não encontrado.");
        }

        logradouro.value = dados.logradouro || "";
        bairro.value = dados.bairro || "";
        cidade.value = dados.localidade || "";
        estado.value = dados.uf || "";

        feedbackCep.textContent = "Endereço encontrado com sucesso!";

      } catch (erro) {
        logradouro.value = "";
        bairro.value = "";
        cidade.value = "";
        estado.value = "";

        feedbackCep.textContent =
          erro.message === "CEP não encontrado."
            ? "CEP não encontrado. Confira os números."
            : "Não foi possível consultar o CEP. Tente novamente.";
      }
    });
  }

  const valorDoacao = document.querySelector("#valor-doacao");
  const botaoCalcular = document.querySelector("#calcular-doacao");
  const resultadoDoacao = document.querySelector("#resultado-doacao");

  if (valorDoacao && botaoCalcular && resultadoDoacao) {
    botaoCalcular.addEventListener("click", async () => {
      const valor = Number(valorDoacao.value);

      resultadoDoacao.textContent = "";

      if (!Number.isFinite(valor) || valor <= 0) {
        resultadoDoacao.textContent =
          "Informe um valor válido maior que zero.";

        return;
      }

      botaoCalcular.disabled = true;
      botaoCalcular.textContent = "Consultando...";

      resultadoDoacao.textContent = "Buscando as cotações atuais...";

      try {
        const resposta = await fetch(
          "https://api.frankfurter.dev/v1/latest?base=BRL&symbols=USD,EUR"
        );

        if (!resposta.ok) {
          throw new Error("Não foi possível consultar as cotações.");
        }

        const dados = await resposta.json();

        const valorDolar = valor * dados.rates.USD;
        const valorEuro = valor * dados.rates.EUR;

        const formatarMoeda = (quantia, moeda) => {
          return quantia.toLocaleString("pt-BR", {
            style: "currency",
            currency: moeda
          });
        };

        resultadoDoacao.innerHTML = `
          <p>Com <strong>${formatarMoeda(valor, "BRL")}</strong>, você teria aproximadamente:</p>
          <p><strong>${formatarMoeda(valorDolar, "USD")}</strong> em dólares.</p>
          <p><strong>${formatarMoeda(valorEuro, "EUR")}</strong> em euros.</p>
          <small>Cotação de referência: ${dados.date}.</small>
        `;

      } catch (erro) {
        resultadoDoacao.textContent =
          "Não foi possível consultar as cotações. Tente novamente.";

        console.error("Erro ao consultar cotação:", erro);

      } finally {
        botaoCalcular.disabled = false;
        botaoCalcular.textContent = "Consultar valores";
      }
    });
  }

  const secaoAdocao = document.querySelector(".adocao-texto");

  if (secaoAdocao) {
    const passos = secaoAdocao.querySelector(".passos");

    if (passos) {
      const destaqueAnimal = document.createElement("div");
      destaqueAnimal.classList.add("animal-destaque");

      destaqueAnimal.innerHTML = `
        <div class="animal-destaque-texto">
          <span class="sobretitulo">UM AMIGO ESPECIAL</span>
          <h3>Conheça um cãozinho</h3>
          <p>Todo animal merece carinho, cuidado e uma família.</p>
        </div>
        <div class="animal-conteudo">
          <img class="animal-imagem" alt="Cachorro em destaque">
          <div>
            <strong class="animal-raca">Carregando...</strong>
            <p class="animal-status">Preparando uma nova imagem.</p>
          </div>
        </div>
        <button class="botao botao-principal animal-botao" type="button">
          Conhecer outro cãozinho <span>↻</span>
        </button>
      `;

      passos.insertAdjacentElement("afterend", destaqueAnimal);

      const imagemAnimal = destaqueAnimal.querySelector(".animal-imagem");
      const racaAnimal = destaqueAnimal.querySelector(".animal-raca");
      const statusAnimal = destaqueAnimal.querySelector(".animal-status");
      const botaoAnimal = destaqueAnimal.querySelector(".animal-botao");

      async function buscarAnimal() {
        statusAnimal.textContent = "Buscando uma nova imagem...";
        racaAnimal.textContent = "Carregando...";
        imagemAnimal.removeAttribute("src");

        try {
          const resposta = await fetch(
            "https://dog.ceo/api/breeds/image/random"
          );

          if (!resposta.ok) {
            throw new Error("Não foi possível carregar a imagem.");
          }

          const dados = await resposta.json();

          if (dados.status !== "success") {
            throw new Error("Não foi possível encontrar uma imagem.");
          }

          imagemAnimal.src = dados.message;

          const partesUrl = dados.message.split("/");
          const indiceRaca = partesUrl.indexOf("breeds");
          const raca = partesUrl[indiceRaca + 1];

          if (raca) {
            const nomeRaca = raca
              .split("-")
              .reverse()
              .join(" ");

            racaAnimal.textContent =
              nomeRaca.charAt(0).toUpperCase() + nomeRaca.slice(1);
          } else {
            racaAnimal.textContent = "Um novo amiguinho";
          }

          statusAnimal.textContent =
            "Um novo amiguinho para conhecer!";

        } catch (erro) {
          racaAnimal.textContent = "Ops!";

          statusAnimal.textContent =
            "Não foi possível carregar a imagem. Tente novamente.";

          console.error("Erro ao buscar animal:", erro);
        }
      }

      botaoAnimal.addEventListener("click", buscarAnimal);

      buscarAnimal();
    }
  }

  const elementosAnimados = document.querySelectorAll(
    ".secao, .projeto-card, .formas-ajuda article, .numeros-grid > div"
  );

  elementosAnimados.forEach((elemento) => {
    elemento.classList.add("revelar");
  });

  const observador = new IntersectionObserver(
    (entradas, observadorAtual) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observadorAtual.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  elementosAnimados.forEach((elemento) => {
    observador.observe(elemento);
  });

  const estilosDinamicos = document.createElement("style");

  estilosDinamicos.textContent = `
    .revelar {
      opacity: 0;
      transform: translateY(25px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .revelar.visivel {
      opacity: 1;
      transform: translateY(0);
    }

    .animal-destaque {
      margin: 28px 0;
      padding: 22px;
      background: #f0f3eb;
      border-radius: 20px;
    }

    .animal-destaque h3 {
      margin: 8px 0;
      color: #234f3b;
      font-size: 1.3rem;
    }

    .animal-destaque-texto p,
    .animal-status {
      color: #66736a;
      font-size: 0.88rem;
    }

    .animal-conteudo {
      display: flex;
      align-items: center;
      gap: 18px;
      margin: 18px 0;
    }

    .animal-imagem {
      width: 110px;
      height: 110px;
      object-fit: cover;
      border-radius: 16px;
      background: #e8efe3;
    }

    .animal-raca {
      display: block;
      color: #234f3b;
      text-transform: capitalize;
    }

    .animal-status {
      margin: 5px 0;
    }

    .animal-botao {
      font-size: 0.82rem;
      padding: 11px 17px;
    }

    .form-feedback {
      color: #234f3b;
      font-size: 0.82rem;
      text-align: center;
      font-weight: 700;
    }

    .conversor-doacao {
      grid-column: 1 / -1;
      width: 100%;
      max-width: 520px;
      margin: 28px auto;
      padding: 24px;
      background: #fbf8f1;
      border-radius: 20px;
      color: #26352c;
    }

    .conversor-doacao h3 {
      color: #234f3b;
      margin-bottom: 10px;
    }

    .conversor-doacao label {
      display: block;
      margin: 16px 0 8px;
      font-weight: 700;
    }

    .conversor-doacao input {
      width: 100%;
      padding: 12px;
      border: 1px solid #e8e7df;
      border-radius: 10px;
      font: inherit;
    }

    .conversor-doacao button {
      margin-top: 14px;
      padding: 12px 18px;
      border: none;
      border-radius: 10px;
      background: #234f3b;
      color: white;
      font: inherit;
      cursor: pointer;
    }

    .conversor-doacao button:disabled {
      opacity: 0.65;
      cursor: wait;
    }

    #resultado-doacao {
      margin-top: 18px;
      line-height: 1.7;
    }

    #resultado-doacao small {
      color: #66736a;
    }

    @media (prefers-reduced-motion: reduce) {
      .revelar {
        opacity: 1;
        transform: none;
        transition: none;
      }
    }

    @media (max-width: 600px) {
      .animal-conteudo {
        align-items: flex-start;
      }

      .animal-imagem {
        width: 90px;
        height: 90px;
      }

      .conversor-doacao {
        padding: 18px;
      }
    }
  `;

  document.head.appendChild(estilosDinamicos);
});

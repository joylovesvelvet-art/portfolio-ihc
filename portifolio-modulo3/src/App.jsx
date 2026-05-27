import { useState } from "react";

export default function Portfolio() {
  const [paginaAtual, setPaginaAtual] = useState("inicio");

  const atividades = [
    {
      id: "atividade1",
      titulo: "Atividade Módulo 1",
      subtitulo: "IFOOD",
      descricao:
        "Avaliação da interface do aplicativo iFood com análise de pontos positivos e negativos relacionados à acessibilidade, usabilidade, comunicabilidade e experiência do usuário.",
      pontos: [
        "Localização automática pelo GPS para definir endereço de entrega.",
        "Contador de unidades adicionadas no produto escolhido.",
        "Interface intuitiva com categorias, busca, distância e frete.",
        "Ausência de modo escuro, cancelamentos frequentes e mudanças nas condições de compra.",
      ],
    },
    {
      id: "atividade2",
      titulo: "Atividade Módulo 2",
      subtitulo: "Design Thinking - AVA UFMS",
      descricao:
        "Projeto de melhoria da plataforma AVA da UFMS utilizando Design Thinking para propor soluções de usabilidade, integração e eficiência.",
      pontos: [
        "Salvamento automático e opção de rascunho nas atividades.",
        "Nova aba 'Comece Aqui' para integração de alunos.",
        "Calendário com categorias e marcadores coloridos.",
        "Espaço reservado para protótipos e páginas da atividade.",
      ],
    },
    {
      id: "atividade3",
      titulo: "Atividade Módulo 3",
      subtitulo: "Avaliação Heurística - Sou UFMS",
      descricao:
        "Relatório de avaliação heurística do aplicativo Sou UFMS utilizando as heurísticas de Nielsen para identificar problemas de usabilidade.",
      pontos: [
        "Repetição da opção Entrar na tela inicial.",
        "Mensagens de erro pouco explicativas.",
        "Falta de suporte visual e ajuda para usuários.",
        "Informações pouco adaptadas para alunos EAD.",
      ],
    },
  ];

  const curriculo = [
    ["Dados Pessoais", ["Residência: Ajuda de Baixo - Macaé", "Telefone: (22) 99204-9506", "E-mail: ericacunha123@hotmail.com ou erica_spcunha@hotmail.com", "Data de Nascimento: 16/09/1999", "Nacionalidade: Brasileira"]],
    ["Experiência Profissional", ["Em busca do meu primeiro emprego"]],
    ["Objetivos", ["Atuar de forma responsável aplicando meus conhecimentos para a realização das atividades a mim designadas em áreas administrativas."]],
    ["Formação Acadêmica", ["Ensino Médio Completo", "Técnico em Meio Ambiente - Instituto Federal Fluminense, Campus Macaé, concluído em 2019", "Faculdade de Design Gráfico - IFF Campus Campos Centro, cursando", "Curso de Desenhista de Animação - IFSUL, concluído em 2021"]],
    ["Informações Adicionais", ["Conhecimento em Pacote Office, Windows, Photoshop, Clip Paint Studio, Vegas, Camtasia e Pycharm", "Inglês básico", "Curso em Python"]],
  ];

  const ajuda = [
    ["Projeto estético minimalista", "Uso de blocos organizados, cores suaves e poucos elementos por seção.", "Localização: estrutura geral, cards e seções das atividades."],
    ["Consistência e padronização", "O mesmo padrão de cores, botões, bordas e espaçamentos aparece em todas as páginas.", "Localização: menu, cards, formulário e páginas expansíveis."],
    ["Reconhecimento em vez de memorização", "Títulos claros e botões indicam diretamente o conteúdo de cada área.", "Localização: menu principal, projetos e formulário de contato."],
    ["Flexibilidade e eficiência de uso", "As seções expansíveis permitem acessar informações sem poluir a tela.", "Localização: Sobre, Currículo e Ajuda."],
    ["Ajuda e documentação", "A página Ajuda explica os padrões e heurísticas usados no projeto.", "Localização: aba Ajuda."],
  ];

  const BotaoMenu = ({ id, texto, destaque }) => (
    <button
      type="button"
      onClick={() => setPaginaAtual(id)}
      className={paginaAtual === id ? "active" : destaque ? "help" : ""}
    >
      {texto}
    </button>
  );

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: linear-gradient(135deg, #f8c5ec, #d9ff7a, #f7f7f7); color: #222; }
        .page { width: min(100%, 980px); margin: 0 auto; padding: 28px 18px; }
        .hero { background: #ffb7e8; border: 5px solid #baff55; border-radius: 30px 30px 10px 10px; padding: 34px 20px; text-align: center; box-shadow: 0 15px 35px #0002; }
        .hero h1 { margin: 0; font-size: clamp(42px, 8vw, 78px); letter-spacing: 3px; color: white; text-shadow: 3px 3px 0 #222, -1px -1px 0 #222; }
        .nav { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; background: #ffd7f2; border: 4px solid #baff55; border-top: 0; padding: 14px; border-radius: 0 0 24px 24px; box-shadow: 0 10px 25px #0002; }
        .nav button { text-decoration: none; color: #222; background: white; border: 2px solid #222; border-radius: 14px; padding: 11px 18px; font-weight: 800; font-size: 14px; transition: .2s; cursor: pointer; box-shadow: none; }
        .nav button:hover { transform: translateY(-3px); background: #baff55; }
        .nav button.active { background: #baff55; box-shadow: 0 0 0 4px #fff; }
        .nav button.help { background: #ff5757; color: white; }
        .nav button.help.active { background: #ff5757; color: white; box-shadow: 0 0 0 4px #baff55; }
        .page-content { animation: aparecer .25s ease; }
        @keyframes aparecer { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .intro, .box { background: #baff55; border: 3px solid #a5ef45; border-radius: 25px; padding: 24px; box-shadow: 0 12px 30px #0002; margin-top: 24px; }
        .intro p { margin: 0; text-align: center; font-weight: 700; line-height: 1.6; }
        .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; margin-top: 24px; }
        .card { background: #ffb7e8; border: 3px solid #baff55; border-radius: 25px; padding: 24px; box-shadow: 0 12px 30px #0002; margin-top: 20px; }
        .white { background: white; }
        h2 { text-align: center; font-size: clamp(30px, 5vw, 48px); margin: 0 0 22px; color: #111; }
        h3 { margin-top: 0; font-size: 24px; }
        h4 { margin-bottom: 6px; }
        ul { line-height: 1.7; }
        .pill-list { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
        .pill { background: white; border: 2px solid #222; border-radius: 999px; padding: 10px 16px; font-weight: 700; }
        .project-link { display: block; color: #222; background: #df9bef; border-left: 12px solid #111; padding: 17px; border-radius: 14px; font-weight: 900; margin-top: 12px; transition: .2s; width: 100%; text-align: left; }
        .project-link:hover { transform: scale(1.02); background: #ffb7e8; }
        .section-title { background: #baff55; border: 3px solid #a5ef45; border-radius: 25px; padding: 26px; margin-top: 24px; box-shadow: 0 12px 30px #0002; }
        details { background: #ffd7f2; border: 2px solid #ff9edc; border-radius: 20px; padding: 20px; margin-top: 16px; box-shadow: 0 8px 18px #0001; }
        summary { cursor: pointer; font-size: 22px; font-weight: 900; list-style: none; display: flex; justify-content: space-between; gap: 12px; }
        summary::after { content: '⌄'; transition: .2s; }
        details[open] summary::after { transform: rotate(180deg); }
        .placeholder { height: 260px; display: flex; align-items: center; justify-content: center; text-align: center; background: #f4f4f4; border: 3px dashed #aaa; border-radius: 20px; color: #777; padding: 20px; font-weight: 700; }
        .form { display: grid; gap: 16px; }
        label { font-weight: 900; display: block; margin-bottom: 6px; }
        input, textarea { width: 100%; border: 3px solid #baff55; border-radius: 16px; padding: 14px; font: inherit; outline: none; }
        input:focus, textarea:focus { border-color: #ff75c9; box-shadow: 0 0 0 4px #ffb7e866; }
        .send { cursor: pointer; border: 0; background: #ff75c9; color: #222; border-radius: 16px; padding: 14px 28px; font-weight: 900; font-size: 16px; box-shadow: 0 8px 18px #0002; transition: .2s; }
        .send:hover { transform: translateY(-3px); background: #baff55; }
        .mini-tabs { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
        .mini-tabs button { cursor: pointer; border: 2px solid #222; background: white; border-radius: 12px; padding: 10px 14px; font-weight: 800; }
        .mini-tabs button:hover { background: #ffb7e8; }
        @media (max-width: 720px) { .grid { grid-template-columns: 1fr; } .nav button { flex: 1 1 130px; text-align: center; } .hero h1 { font-size: 44px; } }
      `}</style>

      <main className="page">
        <header className="hero">
          <h1>PORTFÓLIO</h1>
        </header>

        <nav className="nav" aria-label="Menu principal">
          <BotaoMenu id="inicio" texto="INÍCIO" />
          <BotaoMenu id="sobre" texto="SOBRE" />
          <BotaoMenu id="curriculo" texto="CURRÍCULO" />
          <BotaoMenu id="contato" texto="CONTATO" />
          <BotaoMenu id="ajuda" texto="AJUDA" destaque />
        </nav>

        {paginaAtual === "inicio" && (
          <div className="page-content">
            <section className="intro">
              <p>Bem-vindo ao meu Portfólio! Aqui ficarão organizadas as atividades, projetos e conteúdos desenvolvidos ao longo da disciplina de Interface Humano-Computador.</p>
            </section>

            <section className="grid">
              <div className="card">
                <h2>DESTAQUES</h2>
                <ul>
                  <li>Cursando o terceiro semestre</li>
                  <li>Aluna da UFMS na modalidade EAD</li>
                  <li>Disciplina Interface Humano-Computador</li>
                  <li>Professora Lucineide Rodrigues da Silva</li>
                </ul>
              </div>

              <div className="card">
                <h2>PROJETOS</h2>
                <p className="white" style={{ padding: 14, borderRadius: 14 }}>Clique em uma atividade para visualizar o conteúdo resumido do trabalho.</p>
                <div className="mini-tabs">
                  {atividades.map((atividade) => (
                    <button key={atividade.id} onClick={() => setPaginaAtual(atividade.id)}>
                      {atividade.titulo}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {atividades.map((atividade) => (
          paginaAtual === atividade.id && (
            <section className="section-title page-content" key={atividade.id}>
              <h2>{atividade.titulo}</h2>
              <div className="card white">
                <h3>{atividade.subtitulo}</h3>
                <p>{atividade.descricao}</p>
                <ul>{atividade.pontos.map((ponto) => <li key={ponto}>{ponto}</li>)}</ul>
                {atividade.id !== "atividade1" && <div className="placeholder">Espaço reservado para protótipos, imagens ou páginas da atividade.</div>}
              </div>
              <div className="mini-tabs">
                <button onClick={() => setPaginaAtual("inicio")}>Voltar ao Início</button>
                {atividades.map((item) => (
                  item.id !== atividade.id && <button key={item.id} onClick={() => setPaginaAtual(item.id)}>{item.titulo}</button>
                ))}
              </div>
            </section>
          )
        ))}

        {paginaAtual === "sobre" && (
          <section className="section-title page-content">
            <h2>SOBRE</h2>
            <div className="grid">
              <div className="card">
                <div className="placeholder">Espaço reservado para foto, avatar ou ilustração.</div>
              </div>
              <div>
                <details open>
                  <summary>Minha História</summary>
                  <p>Meu nome é Erica Cunha e sou aluna da Universidade Federal do Mato Grosso do Sul - UFMS, onde atualmente curso o Tecnólogo em Tecnologia da Informação na modalidade EAD.</p>
                  <p>Neste site estou realizando uma atividade para a disciplina de Interface Humano-Computador, onde aprendo técnicas de avaliação e criação de produtos e serviços que proporcionem uma boa experiência para o usuário.</p>
                </details>
                <details open>
                  <summary>Minhas Habilidades</summary>
                  <ul>
                    <li>Artesanato em Biscuit</li>
                    <li>Iniciante em Programação</li>
                    <li>Ilustração</li>
                    <li>Photoshop, Excel e Word/Docs</li>
                    <li>Experiência com uso de IAs</li>
                    <li>Técnica em Meio Ambiente</li>
                  </ul>
                </details>
                <details open>
                  <summary>Minhas Experiências</summary>
                  <ul>
                    <li>Experiência em administração em colégio federal com gestão de alunos</li>
                    <li>Experiência com computadores</li>
                    <li>Superior incompleto em Tecnologia da Informação</li>
                  </ul>
                </details>
              </div>
            </div>
            <div className="card" style={{ marginTop: 20 }}>
              <h3 style={{ textAlign: "center" }}>HABILIDADES E INTERESSES</h3>
              <div className="pill-list">
                <span className="pill">UX/UI</span><span className="pill">Design Thinking</span><span className="pill">HTML/CSS</span><span className="pill">Acessibilidade</span><span className="pill">Prototipação</span>
              </div>
            </div>
          </section>
        )}

        {paginaAtual === "curriculo" && (
          <section className="section-title page-content">
            <h2>CURRÍCULO</h2>
            <div className="card white" style={{ textAlign: "center" }}><h3>ÉRICA DA SILVA PEREIRA CUNHA</h3></div>
            {curriculo.map(([titulo, itens]) => (
              <details open key={titulo}>
                <summary>{titulo}</summary>
                <ul>{itens.map((item) => <li key={item}>{item}</li>)}</ul>
              </details>
            ))}
          </section>
        )}

        {paginaAtual === "contato" && (
          <section className="section-title page-content">
            <h2>CONTATO</h2>
            <div className="card white">
              <p style={{ textAlign: "center", fontWeight: 700 }}>Entre em contato comigo para saber mais sobre mim e os serviços que posso oferecer.</p>
              <form className="form">
                <div><label>Nome</label><input placeholder="Digite seu nome completo" /></div>
                <div><label>E-mail</label><input type="email" placeholder="Digite seu e-mail" /></div>
                <div><label>Assunto</label><input placeholder="Digite o assunto da mensagem" /></div>
                <div><label>Mensagem</label><textarea rows="6" placeholder="Digite sua mensagem"></textarea></div>
                <div style={{ textAlign: "center" }}><button className="send" type="submit">ENVIAR</button></div>
              </form>
            </div>
          </section>
        )}

        {paginaAtual === "ajuda" && (
          <section className="section-title page-content">
            <h2>AJUDA</h2>
            <div className="card white">
              <p style={{ textAlign: "center", fontWeight: 700 }}>Esta página apresenta as heurísticas, diretrizes e padrões de usabilidade utilizados durante o desenvolvimento do portfólio.</p>
              {ajuda.map(([titulo, descricao, local]) => (
                <details open key={titulo}>
                  <summary>{titulo}</summary>
                  <p>{descricao}</p>
                  <p><strong>{local}</strong></p>
                </details>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
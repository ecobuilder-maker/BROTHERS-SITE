export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <section className="relative overflow-hidden border-b border-zinc-200 bg-gradient-to-b from-zinc-50 to-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-sm font-medium text-emerald-700">
                Mercado de grãos com seriedade, agilidade e confiança
              </div>
              <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                BROTHERS CORRETORA DE CEREAIS LTDA
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
                Soluções objetivas para intermediação de negócios no setor de cereais, conectando produtores,
                compradores e oportunidades com segurança, transparência e visão comercial.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contato"
                  className="rounded-2xl bg-zinc-950 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.01]"
                >
                  Falar com a equipe
                </a>
                <a
                  href="#sobre"
                  className="rounded-2xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
                >
                  Conheça a empresa
                </a>
              </div>
            </div>

            <div>
              <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="rounded-2xl bg-zinc-50 p-5">
                    <p className="text-sm font-medium text-zinc-500">Atuação</p>
                    <p className="mt-2 text-lg font-semibold text-zinc-900">Compra e venda de cereais</p>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-5">
                    <p className="text-sm font-medium text-zinc-500">Foco</p>
                    <p className="mt-2 text-lg font-semibold text-zinc-900">Negócios claros e eficientes</p>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-5">
                    <p className="text-sm font-medium text-zinc-500">Compromisso</p>
                    <p className="mt-2 text-lg font-semibold text-zinc-900">Transparência comercial</p>
                  </div>
                  <div className="rounded-2xl bg-zinc-50 p-5">
                    <p className="text-sm font-medium text-zinc-500">Relacionamento</p>
                    <p className="mt-2 text-lg font-semibold text-zinc-900">Parcerias de longo prazo</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Sobre a Brothers</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Intermediação comercial com base em confiança e resultado
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-zinc-600">
              A BROTHERS CORRETORA DE CEREAIS LTDA atua na conexão entre oferta e demanda no mercado de cereais,
              contribuindo para negociações mais seguras, ágeis e bem estruturadas. Nosso objetivo é facilitar o
              ambiente comercial com profissionalismo, leitura de mercado e atenção a cada operação.
            </p>
            <p className="mt-5 text-lg leading-8 text-zinc-600">
              Trabalhamos com foco em relacionamento, credibilidade e alinhamento entre as partes, sempre buscando
              eficiência nas tratativas e solidez nas oportunidades geradas.
            </p>
          </div>
        </div>
      </section>

      <section id="servicos" className="bg-zinc-50 py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Serviços</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Um site direto ao ponto, com o essencial da operação
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: 'Intermediação de Negócios',
                text: 'Conexão estratégica entre vendedores e compradores do mercado de cereais.',
              },
              {
                title: 'Apoio Comercial',
                text: 'Suporte nas tratativas para tornar a negociação mais clara, objetiva e eficiente.',
              },
              {
                title: 'Relacionamento de Mercado',
                text: 'Construção de pontes comerciais sustentáveis com visão de longo prazo.',
              },
              {
                title: 'Atendimento Personalizado',
                text: 'Comunicação próxima para entender a necessidade de cada operação.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-zinc-950">{item.title}</h3>
                <p className="mt-3 leading-7 text-zinc-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="rounded-[2rem] bg-zinc-950 px-8 py-12 text-white lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">Diferenciais</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Simplicidade, confiança e foco no negócio
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                'Atendimento objetivo',
                'Postura profissional',
                'Visão comercial prática',
                'Relações de confiança',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-medium">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="border-t border-zinc-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">Contato</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Vamos conversar sobre oportunidades no mercado de cereais
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-600">
                Use este espaço para inserir os canais oficiais da empresa e facilitar o primeiro contato com clientes e parceiros.
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8">
              <div className="space-y-5 text-zinc-700">
                <div>
                  <p className="text-sm font-medium text-zinc-500">Telefone / WhatsApp</p>
                  <p className="mt-1 text-lg font-semibold">(00) 00000-0000</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-500">E-mail</p>
                  <p className="mt-1 text-lg font-semibold">contato@brothersagronegocio.com.br</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-500">Endereço</p>
                  <p className="mt-1 text-lg font-semibold">Cidade - Estado</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-500">Horário de atendimento</p>
                  <p className="mt-1 text-lg font-semibold">Segunda a Sexta, das 8h às 18h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-zinc-500 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 BROTHERS CORRETORA DE CEREAIS LTDA. Todos os direitos reservados.</p>
          <p>Site institucional simples, direto e profissional.</p>
        </div>
      </footer>
    </main>
  );
}

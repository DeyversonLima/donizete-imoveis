# Donizete Imóveis

Site imobiliário desenvolvido como projeto ACE do CEUB em colaboração com Donizete Novais. Apresenta imóveis, serviços, equipe e artigos, com navegação responsiva e canais de contato.

## Executar localmente

Com Node.js e npm instalados, execute:

```sh
npm ci
npm run dev
```

Abra o endereço mostrado pelo Vite. No Windows, também é possível iniciar pelo arquivo `IniciarProjeto.bat`.

## Build e verificações

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

O build é gerado em `dist/`. Para hospedar o site estático, configure o servidor para encaminhar as rotas da aplicação para `index.html`.

## Dados e contato

- O catálogo e os artigos estão em `src/data/`.
- Os favoritos ficam no armazenamento local do navegador.
- O formulário de contato prepara uma mensagem no WhatsApp. O visitante decide se quer enviá-la.
- A execução do site usa React, React Router, Vite e Tailwind CSS e dispensa chaves de API.

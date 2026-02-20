# Middleware

O arquivo `middleware.ts` ainda disponível na versão `15` do _Next.JS_ me permite controlar
os acessos às rotas da aplicação, impedindo o acesso às páginas que necessitam de autenticação, liberando apenas às de acesso público.

Neste exemplo simples o `middleware.ts` captura a transição e rota, verifica se existe o cookie `token` e se o destino desejado é privado.

A decisão de usa-lo foi para facilitar o controle de rotas e garantir que a entrega do destino só será realizada se permitida, evitando assim loading desnecessário.

## Observações

Para projetos mais complexos, com autenticações reais eu sugiro o udo do `NextAuth.js`, pois entrega uma vasta variedades de providers, trabalha com _JWT_
e faz uma gestão de sessão com maestria.

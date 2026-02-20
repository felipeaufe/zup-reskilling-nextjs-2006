# Api auth

Aqui eu tentei recriar um sistema de autenticação maduro e escalável, apenas para ilustrar uma forma elegante de tratar manualmente um
sistema de autenticação da forma correta.

**Client side:**

Como o login retorna um cookie `session`, essa informação fica disponível no client e poderá ser acessada via `useSession`;

**Server side:**

Para ter cesso aos dados do usuário logado, basta chamar a função `getSession` da lib `session`, dessa forma garantimos passar as informações do cliente em
todas as requisições.

Dessa forma simulamos um JWT acessível tanto no `client` quanto no `server`.

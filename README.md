# EstudAI

Plataforma de estudos para concursos militares: landing page, compra com **Mercado Pago**, acesso por **Clerk** e área do estudante.

## Como o fluxo funciona

1. O visitante clica em **Comprar acesso**, informa nome e e-mail em `/checkout` e é levado ao Mercado Pago (Pix, cartão ou boleto).
2. Quando o pagamento é **aprovado**, o Mercado Pago avisa `/api/webhooks/mercadopago`. O servidor consulta o pagamento direto na API do Mercado Pago (não confia no corpo da notificação), confere o valor e libera o acesso.
3. Para um aluno novo, o Clerk **envia um e-mail de convite** com o link para criar o acesso (`/cadastro`). Se o e-mail já tem conta, o acesso é apenas atualizado.
4. O aluno entra em `/entrar` com um código enviado por e-mail (sem senha) e chega em `/estudos`.
5. Estorno ou chargeback remove o acesso automaticamente.

O acesso fica no `publicMetadata` do usuário no Clerk (`acesso`, `acessoAte`, `pagamentoId`). Só o servidor consegue escrever nesse campo. Não há banco de dados.

## Configuração

```bash
npm install
cp .env.example .env.local   # preencha as chaves
npm run dev
```

### Mercado Pago
1. Crie uma aplicação em [mercadopago.com.br/developers](https://www.mercadopago.com.br/developers) e copie o **Access Token de teste** para `MERCADOPAGO_ACCESS_TOKEN`.
2. (Recomendado) Em *Suas integrações > Webhooks*, gere a assinatura secreta e coloque em `MERCADOPAGO_WEBHOOK_SECRET`.
3. O webhook só funciona com URL pública **https**. Em desenvolvimento, use um túnel (ex.: ngrok) e coloque a URL em `NEXT_PUBLIC_APP_URL`. Em `http://localhost` o checkout abre normalmente, mas o acesso não será liberado automaticamente.
4. Para ir ao ar, troque pelas credenciais de produção.

### Clerk
1. Crie um app em [dashboard.clerk.com](https://dashboard.clerk.com) e copie as duas chaves para o `.env.local`.
2. Em *User & authentication*, deixe **E-mail** como identificador e o login por **código enviado por e-mail**; desative senha e login social.
3. Em *Restrictions*, coloque o cadastro em modo **restrito (somente por convite)**. Assim ninguém cria conta sem ter pago.
4. (Opcional) Personalize o e-mail de convite em *Customization > Emails*.

### Publicação
O projeto **não é mais um site estático** (antes usava `output: 'export'`), porque precisa de rotas de servidor. Publique em um host Node, como a Vercel, e cadastre as mesmas variáveis de ambiente lá.

## Onde editar

| Arquivo | Conteúdo |
| --- | --- |
| `app/lib/products.ts` | Produto, preço e prazo de acesso (`diasDeAcesso`). O preço cobrado vem daqui |
| `app/lib/area.ts` | Materiais da área do estudante e situações de suporte |
| `app/api/checkout/route.ts` | Cria o pagamento no Mercado Pago |
| `app/api/webhooks/mercadopago/route.ts` | Confirma o pagamento e libera/revoga o acesso |
| `app/lib/liberarAcesso.ts` | Integração com o Clerk (convite e metadados) |
| `middleware.ts` | Protege `/estudos` |
| `app/estudos/page.tsx` | Área do estudante |
| `app/page.tsx`, `app/Faq.tsx` | Landing page |

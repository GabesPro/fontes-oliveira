# Fontes Oliveira Advocacia — versão revisada

## Arquivos
- `index.html`: estrutura da página One Page.
- `styles.css`: estilos, responsividade e acessibilidade.
- `script.js`: menu, links de contato e validação do formulário.
- `assets/`: imagens e logotipo originais do projeto (não foram fornecidos nos arquivos recebidos).

## Como executar
Abra `index.html` no navegador ou utilize a extensão Live Server no VS Code.

## Configuração obrigatória antes de publicar
Abra `script.js` e preencha `SITE_CONFIG` com os dados oficiais:

```js
const SITE_CONFIG = {
  contactEmail: "email-oficial@dominio.com",
  whatsappNumber: "5579999999999"
};
```

- `contactEmail`: endereço que receberá as mensagens. O formulário usa `mailto:` e abre o aplicativo de e-mail do visitante; não envia diretamente por servidor.
- `whatsappNumber`: somente dígitos, com código do país e DDD (Brasil: 55 + DDD + número). Os botões de WhatsApp aparecem automaticamente quando esse campo estiver preenchido.
- Confirme endereço, telefone, redes sociais, textos das áreas de atuação, datas e conteúdo dos artigos com o escritório antes da publicação.

## Limitação importante do formulário
Esta versão não possui backend nem serviço de envio. O formulário valida os campos e prepara um e-mail no aplicativo configurado no dispositivo do visitante. Para envio direto, sem depender do aplicativo de e-mail, será necessário contratar/configurar um serviço de formulários ou backend e informar o endpoint/credenciais apropriados. Não inserir chaves secretas no JavaScript público.

## Imagens
O CSS mantém os caminhos `assets/hero-justica.jpg`, `assets/escritorio.jpg`, `assets/diferenciais.jpg` e `assets/contato.jpg`; o HTML também referencia `assets/Logo vertical_06.png`. Esses arquivos não estavam entre os anexos recebidos. Copie os arquivos originais para `assets/` para evitar imagens ausentes.

## Observações sobre conteúdo
As descrições das quatro áreas foram alinhadas aos respectivos títulos como redação inicial. A equipe jurídica deve validar se correspondem exatamente aos serviços efetivamente prestados. Os cards do blog continuam como conteúdo demonstrativo e os links direcionam para contato, não para artigos individuais.

## Preservação
Os arquivos enviados originalmente não foram sobrescritos. Esta pasta contém a cópia de trabalho revisada.


## Seção Nossa equipe
A página inclui uma seção de apresentação dos advogados, com três cards editáveis. Em `index.html`, substitua em cada card o nome, a função, a breve apresentação e o número de inscrição OAB/UF. Para adicionar ou remover profissionais, duplique ou remova um bloco `<article class="team-card">...</article>`. Substitua o espaço “Foto profissional” pela fotografia autorizada do profissional, mantendo a classe `team-card__photo` e um texto alternativo descritivo. Confirme os dados profissionais e a autorização de uso das imagens antes de publicar.


## Seção institucional — Nossa forma de atuar
A antiga apresentação visual do blog foi substituída por uma seção institucional com quatro etapas: entendimento da necessidade, análise jurídica, definição da estratégia e acompanhamento. A navegação principal agora aponta para `#forma-atuacao`. Os arquivos da versão anterior foram preservados em `backup_antes_secao/`, além dos backups originais já existentes.

Os textos das etapas foram redigidos como descrição institucional preliminar a partir da proposta aprovada. A equipe do escritório deve confirmar que o fluxo corresponde à prática real antes da publicação. Nenhuma imagem externa ou fotografia não autorizada foi adicionada; os ícones são SVGs vetoriais locais no próprio HTML.

## Formulário de contato — integração EmailJS
O formulário agora contém nome, e-mail, telefone e mensagem, valida os campos obrigatórios e está preparado para envio assíncrono pelo EmailJS. O SDK oficial é carregado pelo CDN. Consulte `GUIA_CONFIGURACAO_EMAILJS.md` para criar o serviço e o modelo, definir o destinatário de teste e inserir os identificadores públicos em `SITE_CONFIG.emailJs` no `script.js`.

**Atenção:** a integração não envia mensagens até que `publicKey`, `serviceId` e `templateId` válidos sejam configurados no EmailJS. O destinatário de teste é configurado no campo **To Email** do modelo EmailJS, não no código do site. Não inserir chave privada, senha ou token secreto no JavaScript público.

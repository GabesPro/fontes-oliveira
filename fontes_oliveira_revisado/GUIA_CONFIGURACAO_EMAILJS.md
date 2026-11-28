# Configuração do formulário de contato — EmailJS

## Estado desta entrega

O formulário foi preparado para enviar mensagens reais com o SDK oficial do EmailJS, mantendo HTML, CSS e JavaScript puros. O destinatário temporário informado para os testes é **Vitorgabrielsantosbezerra60@gmail.com**.

**Os três identificadores públicos fornecidos já foram inseridos no `script.js`.** O envio real ainda depende de confirmar o destinatário e os nomes dos campos no template, bem como executar um envio de teste no navegador.

## 1. Conferir o serviço e o template existentes

Os identificadores já informados estão configurados no projeto:

- Service ID: `service_ac6a1wu`
- Template ID: `template_phrxa5y`
- Public Key: configurada no `script.js`

No painel EmailJS, confirme que o serviço está conectado e que o template `template_phrxa5y` usa exatamente estas variáveis: `user_name`, `user_email`, `user_phone` e `message`.

## 2. Conferir destinatário e resposta

No campo **To Email** do template, configure o endereço temporário informado para os testes. Em **Reply To**, use `{{user_email}}`. O destinatário fica no painel do EmailJS, não no JavaScript do site.

## 4. Revisar o modelo de e-mail

Abra **Email Templates**, edite o template `template_phrxa5y` e confira os campos abaixo. Não crie outro template se esse já for o modelo correto:

**Assunto sugerido**

`Contato pelo site Fontes Oliveira — {{user_name}}`

**Corpo sugerido**

```text
Nova mensagem recebida pelo formulário do site (ambiente de testes).

Nome: {{user_name}}
E-mail: {{user_email}}
Telefone: {{user_phone}}

Mensagem:
{{message}}
```

Salve o modelo no painel. O Template ID já está preenchido no projeto.

O destinatário deve permanecer definido no painel do EmailJS, não em um campo enviado pelo navegador. Assim, visitantes não conseguem escolher o endereço de destino por meio do formulário.

## 5. Identificadores públicos

A Public Key, o Service ID e o Template ID já estão preenchidos em `SITE_CONFIG.emailJs`, no arquivo `script.js`. Não é necessário substituir marcadores. Esses identificadores são destinados ao uso pelo código do navegador. **Não coloque Private Key, senha, token privado ou credencial de acesso nesse arquivo.** Não é necessário criar `.env`: em um site estático sem etapa de build, variáveis de ambiente não ficam disponíveis no navegador.

## 6. Testar

1. Publique a cópia de teste em ambiente de homologação ou abra-a por um servidor local com conexão à internet (não dependa apenas de `file://`).
2. Abra a seção Contato e envie uma mensagem de teste com nome, e-mail válido, telefone com DDD e mensagem com pelo menos 10 caracteres.
3. Confirme a mensagem de sucesso no formulário e procure o e-mail em `Vitorgabrielsantosbezerra60@gmail.com`, inclusive nas pastas Spam/Lixo eletrônico.
4. Teste também os campos vazios, e-mail inválido e telefone inválido.
5. Consulte o histórico de envios do EmailJS para verificar a resposta do serviço.

O formulário impede submissões simultâneas enquanto envia e o SDK limita chamadas repetidas na sua proteção padrão. A validação no navegador melhora a experiência, mas não substitui controles antiabuso no serviço. Antes de abrir o site ao público, avalie ativar as proteções disponíveis na conta EmailJS e revisar a política de privacidade/consentimento para o tratamento dos dados enviados.

## 7. Trocar para o e-mail institucional futuramente

Quando o escritório disponibilizar o endereço oficial, basta alterar **To Email** no modelo do EmailJS. O HTML, CSS e JavaScript do formulário não precisam ser reconstruídos. Se a empresa criar outra conta EmailJS, será necessário substituir os identificadores públicos correspondentes no `SITE_CONFIG.emailJs`.

## Limites do plano gratuito

Na consulta à página oficial de preços, o plano Free informa 200 solicitações mensais, até 2 modelos de e-mail, requisições de até 50 KB e histórico limitado. A página informa que não exige cartão de crédito. Os limites e preços podem mudar; confirme no painel antes de uso contínuo.

Fonte: https://www.emailjs.com/pricing/

## Referências oficiais

- Tutorial de formulário: https://www.emailjs.com/docs/tutorial/creating-contact-form/
- SDK `sendForm`: https://www.emailjs.com/docs/sdk/send-form/
- Instalação pelo script do navegador: https://www.emailjs.com/docs/sdk/installation/

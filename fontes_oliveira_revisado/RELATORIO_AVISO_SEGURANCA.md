# Implementação — Aviso institucional de segurança

## Alterações
- Modal nativo HTML `<dialog>`, aberto automaticamente quando não há confirmação recente.
- Texto preventivo fornecido, sem inventar telefone, endereço ou outros contatos.
- Fechamento pelo botão e pela tecla Escape.
- Registro da confirmação em `localStorage`, com reapresentação após 30 dias.
- Estilos responsivos alinhados à paleta institucional e à fonte Reyhan.
- Foco e contenção de teclado tratados pelo elemento modal nativo; animação reduzida respeita `prefers-reduced-motion`.
- Nenhuma outra seção, menu ou funcionalidade foi intencionalmente alterada.

## Armazenamento
Chave: `fontesOliveira.securityNotice.dismissedAt`. O prazo é contado a partir do fechamento. Se `localStorage` estiver bloqueado, o aviso aparece novamente na próxima visita, mas continua fechável.

## Arquivos alterados
`index.html`, `styles.css` e `script.js`.

## Backup
Os três arquivos anteriores estão em `backup_antes_aviso_seguranca/`.

## Verificações
Estrutura, identificadores, texto e integração verificados. Teste sintático do JavaScript executado com Node.js. A inspeção interativa em navegador real e dispositivos físicos ainda deve ser feita antes da publicação.

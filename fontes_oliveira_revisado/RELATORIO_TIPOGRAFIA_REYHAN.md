# Atualização tipográfica — Fontes Oliveira

## Alterações realizadas
- Fonte Reyhan configurada localmente por `@font-face`.
- Os 10 arquivos TTF originais foram preservados em `assets/fonts/original/`.
- Foram geradas versões WOFF2 otimizadas em `assets/fonts/web/`, utilizadas preferencialmente pelo navegador.
- O HTML passou a pré-carregar os arquivos Reyhan Light e Bold e não solicita mais Inter/Montserrat ao Google Fonts.
- As variáveis tipográficas e pesos do CSS foram ajustados para a família Reyhan.
- O JavaScript foi mantido sem alterações.
- Backup do HTML e CSS imediatamente anteriores à mudança em `backup_tipografia_antes/`.

## Pesos disponíveis
- 200: Extralight e Extralight Italic
- 300: Light e Light Italic
- 700: Bold e Bold Italic
- 800: Extrabold e Extrabold Italic
- 900: Black e Black Italic

Não foram criados pesos Regular (400), Medium (500) ou Semibold (600), pois não foram fornecidos.

## Verificações
- Comparação de integridade: os arquivos soltos mais recentes de HTML/CSS/JS eram idênticos aos arquivos correspondentes do ZIP-base.
- Todos os 10 TTF foram copiados e todos os 10 WOFF2 foram gerados e reabertos com sucesso pelo FontTools.
- Verificação de referências: 10 declarações `@font-face`, sem chamadas para Google Fonts, variáveis tipográficas Reyhan presentes.
- JavaScript comparado por SHA-256: inalterado.
- Cores: declarações de cores e variáveis de paleta comparadas ao CSS original; nenhuma alteração intencional ou textual em valores de cor.
- Estrutura HTML: tags e conteúdo preservados; somente bloco de carregamento remoto de fontes foi substituído por pré-carregamento local.

## Observação de validação visual
A validação automatizada de arquivos e referências não substitui a inspeção visual em navegador real. Recomenda-se conferir a versão local em desktop e celular antes de publicar.

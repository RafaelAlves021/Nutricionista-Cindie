# Cindie Braz • Prévia institucional

[Abrir a prévia no GitHub Pages](https://rafaelalves021.github.io/Nutricionista-Cindie/)

Site estático em português do Brasil. O conteúdo publicável está em `docs/`. Abra `docs/index.html` em um navegador. Não há instalação, compilação, banco de dados ou dependências externas em tempo de execução. Navegar pelo conteúdo não requer conexão. Visitar os perfis e usar os canais de contato depende dos serviços externos e do dispositivo.

A cópia local da entrega inclui `previa/Cindie-Braz.html`, com imagens, fontes, licenças, estilos, scripts e política de privacidade incorporados. É a opção de arquivo único para apresentar no celular. Abra no navegador, pois alguns visualizadores de arquivos desativam JavaScript. O original para manutenção é `docs/`. Para refazer a cópia após editar os arquivos, execute `python previa/gerar.py` na pasta da entrega. Ao trocar os nomes das imagens ou a estrutura do HTML, adapte esse utilitário opcional. As capturas e os registros das imagens ficam em `previa/`, fora da publicação.

## Teste local

Na raiz do projeto, com Python 3 disponível, execute o comando abaixo e abra [a prévia local](http://127.0.0.1:8000/). Encerre o servidor com Ctrl+C.

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Para reproduzir o caminho de projeto do GitHub Pages em uma pasta isolada, copie somente `docs/` e abra [a simulação em subdiretório](http://127.0.0.1:8001/nome-do-repositorio/). Refaça a cópia após mudanças.

```powershell
$raiz = Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString())
New-Item -ItemType Directory -Path $raiz | Out-Null
Copy-Item -LiteralPath .\docs -Destination (Join-Path $raiz 'nome-do-repositorio') -Recurse
python -m http.server 8001 --bind 127.0.0.1 --directory $raiz
```

O servidor simples do Python mostra a própria página de erro. Abra `404.html` para inspecionar a página do site. No Pages, o HTML de erro calcula o início do projeto pelo primeiro componente do caminho, mesmo em URLs profundas. Esse cálculo requer JavaScript. Se migrar para a raiz de um domínio, ajuste o retorno no script e o link de reserva da página 404.

## Conteúdo e configuração

- `docs/index.html` reúne o conteúdo, os ícones em SVG e as alternativas de navegação sem scripts. As quatro explicações, receitas e dúvidas continuam disponíveis com JavaScript desativado.
- `docs/assets/css/style.css` define cores em `:root`, fontes, ajustes de tela, foco e redução de movimento.
- `docs/assets/js/config.js` reúne os contatos, estados opcionais e textos de mensagem. Mantenha a sintaxe do objeto `window.CINDIE`. As mudanças valem ao recarregar.
- `docs/assets/js/main.js` controla menu, índice local, mensagens e barra inferior. Nenhum interesse é gravado, adicionado a links ou enviado aos canais. Os textos de contato dependem apenas da ação escolhida.
- `docs/politica-de-privacidade.html` descreve os recursos. Reveja o texto se mudar a hospedagem ou adicionar serviços.

| Campo | Como manter |
| --- | --- |
| `telefone` | Use o número comercial com código do país e sinal de mais. Revise também os links e textos estáticos no HTML para navegação sem JavaScript. |
| `perfilNutrium`, `instagram` | Use os endereços completos verificados. Atualize também o perfil escrito no texto e os links de reserva do HTML, inclusive na 404. |
| `whatsappConfirmado`, `numeroWhatsApp` | Mantenha `false` até confirmar o número e sua finalidade. Depois insira os dígitos com código do país e DDD, sem sinal de mais, e altere para `true`. |
| `mensagens` | Edite o texto puro de cada ação. O script aplica `encodeURIComponent` uma única vez na criação de cada link direto. Não inclua dados de saúde. |
| `contagens.pacientes`, `contagens.avaliacoes` | Edite `valor` e ajuste `exibir` em cada item. Com os dois em `false` o bloco inteiro desaparece. Preserve as unidades e confirme a data dos dados. |
| `urlPublicaEbook` | Vazia, oferece uma mensagem para pedir informações. Uma URL HTTPS autorizada habilita “Acessar e-book”. Não use links de edição. |
| `urlListaEspera` | Vazia, oculta a lista. Preencha com a URL HTTPS do formulário só depois de confirmar a vigência, o destino e a privacidade. |
| `enderecoConfirmado` | Indicador de revisão, inicialmente `false`. Alterar esse valor por si só não publica endereço. Depois da validação, edite manualmente os textos e os metadados pertinentes. |

O agendamento inicial vai para `#contato`. Ações específicas abrem `#canais`, dentro do mesmo bloco, com uma sugestão revisável. Há um link para o [perfil no Nutrium](https://nutrium.com/p/cindiebraz) e outro de ligação. A cópia depende de permissão do navegador e da disponibilidade da API, geralmente em HTTPS ou localhost. O texto pode ser selecionado manualmente. Quando o WhatsApp estiver ativo, examine o atributo `href` de cada botão sem abrir a conversa. Confira acentos e o texto decodificado. Nunca valide enviando uma mensagem.

## Fotos, identidade e fontes

O briefing chegou sem as quatro referências visuais, a marca, os retratos ou o arquivo do livro. A assinatura, a ilustração e o ícone CB são propostas. As cenas de café da manhã e hambúrguer foram geradas com ImageGen para demonstração. O exemplo de livro é ilustrativo. O título está no HTML. Não há páginas do e-book nesta entrega.

1. Para incluir um retrato autorizado, exporte versões WebP com o mesmo enquadramento e revise `src`, `srcset`, `sizes`, dimensões e texto alternativo de `.mesa img`. Remova `aria-hidden` de `.mesa` se a foto identificar a profissional e mantenha o SVG decorativo oculto dos leitores de tela. Revise a máscara, o enquadramento e a posição da ilustração circular para não cobrir o rosto. Mantenha a foto principal sem carregamento tardio.
2. Quando houver permissão para a capa original, use somente a capa. Substitua a imagem e retire o texto sobreposto dentro de `.capa`. Revise a descrição acessível, mude a proporção de `.capa` para `1414 / 2000` e ajuste as dimensões do arquivo. Confira o título inteiro, sem cortes. Mantenha o carregamento tardio. Exclua da publicação imagens que deixarem de ser usadas.
3. As famílias locais [DM Sans](https://fontsource.org/fonts/dm-sans) e [Bodoni Moda](https://fontsource.org/fonts/bodoni-moda) usam arquivos WOFF2 latinos. Preserve os avisos SIL Open Font License em `docs/assets/fonts/`.

## Revisão antes do lançamento definitivo

- Aprovar a redação em primeira pessoa, a assinatura visual, as imagens e os direitos de uso. Confirmar identificação profissional, registro e denominações de formação. A atuação em saúde da mulher e fertilidade aparece como área de trabalho.
- Revalidar as duas contagens. A ficha do Google não pôde ser verificada pelo CID, por isso o link de confiança abre o Nutrium. O Instagram usa o endereço fornecido e precisa de verificação direta. Não há média de estrelas.
- Confirmar o WhatsApp de agendamento, o endereço e o CEP, as modalidades por faixa etária e os canais de consultoria. Enquanto isso, a localização permanece limitada a Botafogo, Rio de Janeiro.
- Confirmar se o livro divulgado é o mesmo material e se a distribuição é autorizada. O texto usa as 15 receitas e os números 04, 10 e 14 informados no briefing. Não há afirmação de gratuidade.
- Conferir a privacidade conforme a hospedagem e os serviços externos escolhidos. No GitHub Pages, considerar o [registro de IP para segurança](https://docs.github.com/pt/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).

## GitHub Pages e indexação

A demonstração usa a pasta `docs/` da branch `main` no GitHub Pages. Cada atualização dessa branch pode alterar a prévia pública. As três páginas usam `noindex,nofollow`. O arquivo `robots.txt` permite que robôs leiam essa orientação. Esse aviso não restringe o acesso. Um link público pode ser aberto por outras pessoas.

1. Revise cada atualização com `git status` e `git diff --cached --name-only`. O repositório contém o site em `docs/`, este README, `.gitignore` e o utilitário `previa/gerar.py`. Mantenha arquivos pessoais, capturas, o livro, imagens sem autorização, arquivos compactados e links de edição fora do repositório.
2. Na branch escolhida, confirme a presença de `docs/index.html` e `docs/.nojekyll`. Em **Settings → Pages**, selecione **Deploy from a branch**, escolha a branch e a pasta **/docs**, e salve. Consulte as [instruções oficiais do GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site). Não mude o domínio atual por causa da demonstração.
3. Confira no endereço atribuído pelo Pages o menu, as fontes, os contatos, o rodapé, a política e o retorno da 404 em uma rota profunda. Mantenha os caminhos relativos.
4. Só na versão definitiva, com domínio e identificação aprovados, retire o bloqueio de indexação das páginas a indexar. Mantenha a 404 fora do índice. Defina o canonical absoluto de cada página, os campos Open Graph e uma imagem de compartilhamento autorizada. Crie `sitemap.xml` com URLs reais e definitivas. Referencie o sitemap no arquivo de robôs da raiz do domínio, quando houver controle sobre ele.
5. Prepare JSON-LD do tipo `Person` com nome, profissão, URL e perfis confirmados em `sameAs`. Inclua endereço estruturado somente após validação. Não inclua notas ou avaliações.

## Verificações da entrega

Testes locais no Chrome com Playwright, na pasta simulada `/nome-do-repositorio/` e por abertura direta. Larguras de 320, 375, 390, 430, 768, 1024, 1440 e 1920 px. Houve inspeção de largura, alvos de toque, âncoras, recursos, console, seleções, links, foco, Escape, menu, barra inferior, receitas, FAQ e páginas auxiliares. A 404 foi testada com resposta de erro simulando o Pages. Também foram ensaiados zoom real de 200% no Chrome, movimento reduzido, navegação sem scripts, bloqueio de imagens e fontes, cópia simulada com sucesso e falha e configuração de WhatsApp somente em memória. Nenhum envio externo.

O axe-core foi usado como apoio à revisão. A verificação automática não certifica conformidade. Em uma carga local sem limitação de rede, a página inicial registrou LCP de 400 ms em 390 px e 172 ms em 1440 px, com soma dos deslocamentos de layout sem interação abaixo de 0,01 em ambas. São observações de laboratório com PerformanceObserver. Não houve Lighthouse, medição de INP em uso real ou teste em aparelho físico. Depois da aprovação, testar em dispositivos reais e reavaliar em produção as metas de LCP até 2,5 s, CLS abaixo de 0,1 e INP até 200 ms.

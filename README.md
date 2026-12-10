# BS Security – Site institucional

Site da **Be Safe Security Lda.** (BS Security – Serviços de Segurança), em Mocuba, Zambézia. Feito em HTML, CSS e JavaScript, sem frameworks nem instalação.

## Como abrir

Abra o ficheiro `index.html` no navegador (duplo clique). Mantenha todos os ficheiros e a pasta `img` juntos, senão o estilo e as fotos não carregam.

## Estrutura da pasta

```
bs-security/
├── index.html           Início
├── quem-somos.html      Quem somos
├── servicos.html        Serviços
├── contactos.html       Contactos (formulário e mapa)
├── pedir-proposta.html  Pedir proposta (formulário)
├── style.css            Cores, layout e versão para telemóvel
├── script.js            Menu do telemóvel e validação dos formulários
├── img/                 Fotografias (recortadas dos flyers)
└── README.md            Este ficheiro
```

## Cores

| Uso | Cor |
|---|---|
| Botões e destaques | `#D9296A` |
| Fundo | `#230F40` |
| Rodapé | `#140B26` |
| Texto e secções claras | `#F2F2F2` |
| Texto sobre fundo claro | `#0D0D0D` |

As cores estão no início do `style.css`, em `:root`.

## Onde alterar os dados da empresa

O cabeçalho e o rodapé estão repetidos nos cinco ficheiros `.html`. Ao mudar um dado, altere-o em **todas** as páginas.

- **Telefones:** 86 388 8288 / 86 22 33 777 (rodapé e `contactos.html`)
- **E-mail:** besafelda@gmail.com (rodapé e `contactos.html`)
- **Localização:** Mocuba, Zambézia (rodapé e `contactos.html`)
- **Mapa:** atributo `src` do `<iframe>` em `contactos.html`
- **Alvará e NUIT:** linha de baixo do rodapé

## Por fazer antes de publicar

- [ ] **Ligar os formulários.** Neste momento validam os campos e mostram uma mensagem de sucesso, mas não enviam nada. Ligue-os a um serviço de envio (por exemplo, Formspree ou EmailJS) no `script.js`, no ponto indicado pelo comentário.
- [ ] Substituir as fotografias dos flyers por fotos originais em melhor qualidade.
- [ ] Colocar o logótipo oficial (PNG ou SVG) no lugar do escudo desenhado em código.
- [ ] Confirmar com o cliente telefones, e-mail, localização, alvará e NUIT.
- [ ] Testar todas as páginas no computador e no telemóvel.

## Como publicar

1. Para mostrar ao cliente: arraste a pasta `bs-security` para o Netlify Drop (app.netlify.com/drop) e partilhe o link gerado.
2. Depois da aprovação: registe um domínio (por exemplo, `bssecurity.co.mz`) e aponte-o para o alojamento escolhido.

## Como testar erros

Abra o site no navegador e carregue em **F12**. No separador **Console** aparecem os erros de JavaScript. No separador **Network** vê se alguma imagem ou ficheiro não carregou.

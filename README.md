# 🎨 Gerador de Imagens com IA

Site estático multipágina com a interface de um gerador de imagens por IA: o usuário descreve uma cena, escolhe um estilo, vê o resultado e pode salvar na galeria. Foi meu primeiro projeto no curso de ADS da CESAR School, feito para praticar **HTML, CSS e JavaScript**.

🔗 **Acesse:** https://matheusprojects.github.io/projeto-gerador-imagens/

> A geração ainda não está ligada a um modelo de IA: a página "Gerar Imagem" escolhe uma imagem de exemplo (Lorem Picsum) a partir da descrição. A mesma descrição sempre gera a mesma imagem.

## 📄 Páginas

| Página | Conteúdo |
|---|---|
| `index.html` | Início, com as funções do site |
| `sobre.html` | Sobre o projeto |
| `galeria.html` | Imagens salvas pelo usuário (guardadas no navegador) e exemplos |
| `gerar.html` | Formulário com descrição e estilo (fotorrealista, arte digital, anime, fantasia, cyberpunk) |
| `contato.html` | Formulário que abre um e-mail pronto no programa de e-mail do visitante |

## 🛠️ Tecnologias

- HTML5 semântico, com navegação acessível por teclado
- CSS3 com variáveis, Grid e Flexbox (`estilos/estilo.css`)
- JavaScript puro (`js/app.js`): geração, galeria com `localStorage` e contato via `mailto`

## ▶️ Como executar

Não precisa instalar nada:

```bash
git clone https://github.com/matheusprojects/projeto-gerador-imagens.git
cd projeto-gerador-imagens
open index.html   # ou abra o arquivo no navegador
```

## 🔜 Próximos passos

- Conectar o formulário a uma API de geração de imagens, com um backend para não expor a chave

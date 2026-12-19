# Litti Lab

Site editorial mobile-first da **Litti Lab** (por Dani Lima / [@litti.lab](https://www.instagram.com/litti.lab/)), laboratório criativo de papelaria autoral, impressão 3D, mesa posta e presentes sob medida no Rio de Janeiro.

## Como rodar localmente

```bash
npm install
npm run dev
```

Para validar tipos e gerar o build de produção:

```bash
npm run typecheck
npm run build
```

## Onde atualizar contato e fotos reais

Toda a configuração de contato e conteúdo fica centralizada em `src/data/littiData.ts`:

- **WhatsApp da Litti Lab:** preencha `LITTI_CONTACT.whatsappNumber` apenas com DDI + DDD + número (ex.: `"5521999999999"`). Enquanto estiver vazio, o botão abre o WhatsApp com o texto pronto para escolher o contato.
- **Fotos reais dos produtos:** em cada item de `SHOWCASE_PROJECTS`, adicione o campo opcional `imageUrl` apontando para uma imagem em `public/images/...` (ex.: `imageUrl: "/images/kit-hibrido.jpg"`). Quando `imageUrl` não estiver definido, o cartão exibe a arte editorial vetorial da marca.

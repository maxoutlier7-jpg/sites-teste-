# Vértice Barbearia — Modelo Comercial Premium

Modelo de site comercial reutilizável para agências de criação de sites para pequenos negócios. Desenvolvido em **React 19 + TypeScript + Vite + Tailwind CSS v4**, com visual escuro, premium e responsivo (celular, tablet e desktop).

📋 **Este é um modelo de demonstração.** Todos os nomes, preços, endereço, telefones e imagens são fictícios e editáveis. Substitua pelos dados reais do cliente antes de publicar.

---

## 🚀 Começando

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) (incluído com o Node.js)

### Instalação local

```bash
# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:3000`.

### Build de produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`, prontos para serem enviados a qualquer serviço de hospedagem estática (Vercel, Netlify, GitHub Pages, etc.).

Para pré-visualizar o build localmente:

```bash
npm run preview
```

---

## 🎨 Personalização (passo a passo)

Todo o conteúdo comercial do site fica em **um único arquivo**:

```
src/config/barbershopConfig.ts
```

Abra esse arquivo e edite os seguintes campos:

| Seção | O que editar |
|-------|-------------|
| **Identidade** | `brandName` (nome da barbearia), `cityTag` (cidade/UF para SEO local), `heroTitle`, `heroSubtitle` |
| **Contato** | `whatsappNumber` (apenas dígitos: `55 + DDD + número`), `whatsappDisplay` (telefone com máscara exibido no site), `instagramHandle`, `instagramUrl`, `contactEmail` |
| **Endereço** | `addressStreet`, `addressNeighborhood`, `addressCityState`, `addressCep`, `addressReference`, `googleMapsUrl` |
| **Planos** | `packages` — Bronze, Prata e Ouro: nome, preço demonstrativo (`priceDemo`), duração, itens incluídos e mensagem do WhatsApp |
| **Serviços avulsos** | `services` — lista de serviços individuais com preço e duração |
| **Galeria** | `gallery` — fotos de cortes com categoria, descrição e tier recomendado |
| **Equipe** | `barbers` — nome, função, especialidades, bio, foto e mensagem de agendamento individual |
| **Horários** | `openingHours` — dias da semana e horários de funcionamento |
| **Avaliações** | `reviews` — comece vazio (`[]`). Adicione apenas depoimentos reais de clientes |
| **Modo demo** | `isDemoMode: true` exibe avisos de "dados demonstrativos". Altere para `false` ao publicar com dados reais |

### Imagens

Substitua as imagens na pasta `public/images/` mantendo os mesmos nomes de arquivo, ou atualize os caminhos em `src/config/barbershopConfig.ts`:

- `hero.jpg` — imagem de fundo da seção Hero
- `bancada.jpg` — bancada de trabalho / instrumental
- `cut-fade.jpg`, `cut-barba.jpg`, `cut-executivo.jpg` — galeria de cortes
- `barber-1.jpg`, `barber-2.jpg` — fotos dos barbeiros

> **Dica:** use imagens otimizadas (JPEG/WebP, abaixo de 300 KB cada) para carregamento rápido em celulares.

---

## 📦 Publicação na Vercel

1. Faça commit do projeto em um repositório GitHub.
2. Acesse [vercel.com](https://vercel.com), faça login e clique em **"Add New Project"**.
3. Importe o repositório do GitHub.
4. O Vercel detecta automaticamente que é um projeto Vite. As configurações já estão prontas:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
5. Clique em **Deploy**.

O site será publicado com uma URL do tipo `https://seu-projeto.vercel.app`.

---

## 🔧 Comandos úteis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento com hot-reload |
| `npm run build` | Gera versão otimizada para produção na pasta `dist/` |
| `npm run preview` | Pré-visualiza o build de produção localmente |
| `npm run clean` | Remove a pasta `dist/` |
| `npm run lint` | Verifica tipos TypeScript sem gerar arquivo |

---

## ♿ Acessibilidade e SEO

- **Semântica HTML:** uso correto de `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`.
- **Navegação por teclado:** link "Pular para o conteúdo" visível ao focar com Tab.
- **Redução de movimento:** respeita `prefers-reduced-motion` (desativa animações se o usuário preferir).
- **Schema.org:** dados estruturados `HairSalon` atualizados dinamicamente com base no arquivo de configuração.
- **Meta tags Open Graph e Twitter:** título, descrição e tipo atualizados dinamicamente.
- **Contraste:** paleta escura com texto claro, focos visíveis em elementos interativos.

---

## 📁 Estrutura do projeto

```
vertice-barbearia-modelo-comercial/
├── public/
│   ├── images/              # Imagens públicas (hero, cortes, barbeiros, bancada)
│   └── barbearia-codigo-fonte.zip  # Código-fonte do modelo (opcional)
├── src/
│   ├── assets/              # (não utilizado em produção — imagens estão em public/)
│   ├── components/          # Componentes React (Navbar, Hero, Serviços, Galeria, etc.)
│   ├── config/
│   │   └── barbershopConfig.ts   # ÚNICO arquivo de dados comerciais — edite aqui
│   ├── index.css            # Tailwind CSS v4 + utilitários customizados
│   ├── App.tsx              # Componente raiz + SEO dinâmico
│   └── main.tsx             # Ponto de entrada do React
├── index.html               # HTML principal + meta tags estáticas + Schema.org
├── vite.config.ts           # Configuração do Vite
├── tsconfig.json            # Configuração do TypeScript
├── vercel.json              # Configuração de deploy na Vercel
├── package.json             # Dependências e scripts
└── README.md                # Este arquivo
```

---

## ⚠️ Avisos importantes

- Este modelo **não** utiliza APIs externas que exijam chaves secretas (sem Google Maps API, sem pagamento, sem IA). Todos os links (WhatsApp, Instagram, Google Maps, e-mail) abrem em novas abas usando apenas URLs públicas.
- Não commite credenciais, chaves de API ou arquivos `.env` reais no repositório.
- O arquivo `.gitignore` já está configurado para ignorar `node_modules/`, `dist/` e `.env*`.
- Os dados de contato, preços e endereço no arquivo de configuração são **exemplos demonstrativos**. Substitua por informações reais do cliente antes de publicar.

---

## 📄 Licença

Modelo comercial para uso interno de agências de criação de sites. Livre para personalizar e revender como parte de um projeto de site para cliente final.

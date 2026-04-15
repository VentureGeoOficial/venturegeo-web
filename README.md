# VentureGeo - Territory Run

Plataforma de geotecnologia esportiva com gamificação para a startup **VentureGeo** (Territory Run).

## 🎯 Visão Geral

Territory Run é uma aplicação web responsiva que gamifica a experiência de corrida, permitindo que os usuários conquistem territórios geográficos através de suas atividades esportivas. A interface segue uma estética **Tech-Outdoor** moderna com foco em alto contraste para uso em ambientes externos.

## 📋 Fase 2 - Controle de Acesso e Configurações

Este projeto implementa a **Etapa 2** do desenvolvimento, com foco em:

### 1. Fluxo de Autenticação
- **Splash Screen**: Logo da VentureGeo com o mascote Speed (🦊)
- **Login**: Campo de usuário/senha com opção de login social (Google)
- **Cadastro**: Registro com validação de força de senha em tempo real
- **Recuperação de Senha**: Fluxo seguro com link de confirmação

### 2. Dashboard de Configurações
- **Minha Conta**: Visualização e edição de perfil (Nome e Foto)
  - CPF e Email como campos protegidos (somente leitura)
- **Notificações**: Gerenciamento de canais (App, Email, WhatsApp)
  - Seleção de frequência (Diário, Por Evento, Semanal)
- **Segurança**: Alteração de senha com validação
  - Opção para configurar 2FA
  - Gerenciamento de dispositivos conectados
- **Perguntas Frequentes**: Accordion com FAQs sobre conquista de territórios
- **Fale Conosco**: Canais de suporte (Chat, WhatsApp, Email)
- **Avaliação**: Sistema de 5 estrelas com campo de comentário
- **Sobre**: Informações da startup (v2.0), desenvolvedor e tecnologias
- **Exclusão de Conta**: Modal de confirmação com política de permanência de 30 dias

### 3. Conformidade LGPD
- Footer com links para Política de Privacidade e Termos de Uso
- Banner de consentimento de cookies/dados
- Seção de conformidade LGPD com direitos dos usuários

## 🎨 Design System

### Paleta de Cores (Tech-Outdoor)
- **Deep Navy**: `#19305A` - Fundo e superfícies principais
- **Performance Lime**: `#CCFF00` - Destaques e CTAs
- **Electric Blue**: `#00D2FF` - Links e elementos secundários
- **Neutrals**: Grays para hierarquia visual

### Tipografia
- **Montserrat**: Títulos, botões e destaques (weights: 400, 500, 600, 700, 800)
- **Sistema Sans-serif**: Body text

### Componentes
- Botões com variantes (primary, secondary, outline, ghost)
- Cards com borders subtis
- Tabs para navegação
- Accordion para FAQs
- Dialogs para modais
- Switches para toggles
- Inputs com validação visual

## 🛠️ Stack Técnico

### Frontend
- **Next.js 16** - React framework com App Router
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Icon library
- **Radix UI** - Headless UI components

### Estrutura do Projeto
```
app/
  ├── layout.tsx          # Root layout com metadata
  ├── page.tsx            # Página principal
  └── globals.css         # Estilos globais

components/
  ├── ui/                 # Componentes base (Button, Input, Card, etc.)
  ├── auth/               # Componentes de autenticação
  │   ├── splash-screen.tsx
  │   ├── login-form.tsx
  │   ├── signup-form.tsx
  │   └── password-recovery.tsx
  ├── dashboard/          # Componentes do dashboard
  │   ├── sidebar.tsx
  │   ├── profile-section.tsx
  │   ├── notifications-section.tsx
  │   ├── security-section.tsx
  │   ├── faq-section.tsx
  │   ├── support-section.tsx
  │   ├── rating-section.tsx
  │   ├── about-section.tsx
  │   └── account-deletion.tsx
  └── footer.tsx          # Footer com LGPD

Configuration files
  ├── next.config.js
  ├── tsconfig.json
  ├── tailwind.config.ts
  ├── postcss.config.js
  └── package.json
```

## 🚀 Como Usar

### Instalação
```bash
# Clonar repositório
git clone https://github.com/VentureGeoOficial/venturegeo-web.git
cd venturegeo-web

# Instalar dependências
npm install
# ou
pnpm install
```

### Desenvolvimento
```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Build para Produção
```bash
npm run build
npm run start
```

## ✨ Funcionalidades Implementadas

### Autenticação
- ✅ Splash screen com animação de carregamento
- ✅ Login com validação de email/senha
- ✅ Signup com validação de força de senha em tempo real
- ✅ Recuperação de senha com envio de email
- ✅ Login social (interface pronta para integração)
- ✅ Simulação de autenticação (pronto para integrar com Firebase/Auth0)

### Dashboard
- ✅ Sidebar responsiva (mobile e desktop)
- ✅ Navegação entre seções
- ✅ Perfil com edição de dados
- ✅ Notificações personalizáveis
- ✅ Segurança com alteração de senha
- ✅ FAQ com accordion
- ✅ Canais de suporte
- ✅ Sistema de avaliação
- ✅ Informações sobre o projeto
- ✅ Exclusão de conta com confirmação

### Compliance
- ✅ Footer com links de privacidade
- ✅ Banner de consentimento de cookies
- ✅ Seção de conformidade LGPD
- ✅ Links para políticas

## 📱 Responsividade

- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (< 768px) com menu hambúrguer

## ♿ Acessibilidade

- ✅ Contraste de alto (Ref. RD3 do projeto)
- ✅ Labels associados aos inputs
- ✅ Textos alternativos para ícones
- ✅ Navegação por teclado
- ✅ Elementos semânticos (form, button, etc.)

## 🔐 Segurança

- ✅ Inputs validados
- ✅ Senhas mascaradas
- ✅ Campos sensíveis protegidos (CPF, Email)
- ✅ Confirmação para ações destrutivas
- ✅ LGPD compliant

## 🎓 Rastreabilidade Acadêmica

**Projeto**: VentureGeo - Territory Run  
**Etapa**: 2 - Controle de Acesso e Configurações  
**Instituição**: Centro Universitário Piaget (UniPiaget Brasil)  
**Curso**: CST em Análise e Desenvolvimento de Sistemas  
**Período**: 2026.1  
**Desenvolvedor**: Leonardo Souza Bastos

### Requisitos Funcionais Implementados
- **RF5**: Autenticação segura com login, signup e recuperação de senha
- **RF6**: Gerenciamento de perfil com campos editáveis e protegidos
- **RF7**: Preferências de notificações por canal e frequência
- **RF8**: Segurança com alteração de senha
- **RF9**: FAQ com informações sobre o produto
- **RF10**: Canais de suporte multicanal
- **RF11**: Sistema de avaliação do produto
- **RF12**: Informações sobre a startup
- **RF13**: Exclusão de conta com confirmação
- **RF14**: Conformidade LGPD

## 📸 Screenshots e Prototipagem

Os protótipos da Etapa 2 estão documentados em:
- `ETAPA-2-ELpzM.pdf` - Análise do Estado da Arte e Mapeamento de Soluções
- `pasted-text-Wp8nB.txt` - Especificações técnicas e requisitos

## 🔗 Integração com Backend

Este é um frontend pronto para integração com:
- **Firebase Authentication** para gerenciamento de usuários
- **Firestore/Realtime Database** para armazenar preferências
- **Cloud Functions** para APIs de backend
- **SendGrid/Mailgun** para recuperação de senha
- **Twilio** para notificações via SMS/WhatsApp

## 📝 Licença

Projeto acadêmico para UniPiaget Brasil - 2026.1

## 👨‍💻 Desenvolvedor

**Leonardo Souza Bastos**  
ADS UniPiaget 2026.1  
[LinkedIn](https://linkedin.com) | [GitHub](https://github.com)

## 📧 Contato

Para dúvidas sobre o projeto ou sugestões de melhorias:
- **Email**: venturegeooficial@gmail.com
- **WhatsApp**: +55 (11) 91234-5678

---

**VentureGeo** - Transformando a corrida em uma aventura geoespacial gamificada.

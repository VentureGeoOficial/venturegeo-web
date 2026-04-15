# Documentação de Componentes

## Componentes Base (UI)

### Button
Componente de botão reutilizável com múltiplas variantes.

**Localização**: `components/ui/button.tsx`

**Variantes**:
- `default` - Lime com hover amarelo (Primary CTA)
- `destructive` - Vermelho para ações perigosas
- `outline` - Border lime com texto
- `secondary` - Electric blue para ações secundárias
- `ghost` - Sem fundo para links
- `link` - Apenas texto com underline

**Tamanhos**:
- `default` - 40px height
- `sm` - 36px height (pequeno)
- `lg` - 44px height (grande)
- `icon` - 40px square (apenas ícone)

**Uso**:
```tsx
<Button>Primary Button</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline" size="lg">Large Outline</Button>
```

### Input
Campo de entrada com validação visual.

**Localização**: `components/ui/input.tsx`

**Features**:
- Border cinza escuro ao focar ativa lime
- Placeholder cinzento
- Desabilitado com opacidade reduzida

**Uso**:
```tsx
<Input type="email" placeholder="seu@email.com" />
<Input type="password" placeholder="••••••••" disabled />
```

### Card
Container para seções de conteúdo.

**Localização**: `components/ui/card.tsx`

**Subcomponentes**:
- `Card` - Container principal
- `CardHeader` - Seção de título
- `CardTitle` - Título em lime
- `CardDescription` - Subtítulo em cinza
- `CardContent` - Conteúdo principal
- `CardFooter` - Rodapé com ações

**Uso**:
```tsx
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descrição</CardDescription>
  </CardHeader>
  <CardContent>Conteúdo</CardContent>
</Card>
```

### Tabs
Navegação por abas com conteúdo dinâmico.

**Localização**: `components/ui/tabs.tsx`

**Subcomponentes**:
- `Tabs` - Container principal
- `TabsList` - Barra de abas
- `TabsTrigger` - Botão de aba (ativo: lime)
- `TabsContent` - Conteúdo da aba

**Uso**:
```tsx
<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Aba 1</TabsTrigger>
    <TabsTrigger value="tab2">Aba 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Conteúdo 1</TabsContent>
  <TabsContent value="tab2">Conteúdo 2</TabsContent>
</Tabs>
```

### Accordion
Menu expansível para perguntas frequentes.

**Localização**: `components/ui/accordion.tsx`

**Subcomponentes**:
- `Accordion` - Container principal
- `AccordionItem` - Item individual
- `AccordionTrigger` - Título clicável
- `AccordionContent` - Conteúdo expansível

**Uso**:
```tsx
<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Pergunta?</AccordionTrigger>
    <AccordionContent>Resposta aqui.</AccordionContent>
  </AccordionItem>
</Accordion>
```

### Dialog
Modal para confirmações e formulários.

**Localização**: `components/ui/dialog.tsx`

**Subcomponentes**:
- `Dialog` - Container principal
- `DialogTrigger` - Botão que abre
- `DialogContent` - Conteúdo modal
- `DialogHeader` - Cabeçalho
- `DialogTitle` - Título
- `DialogDescription` - Descrição
- `DialogFooter` - Rodapé com ações

**Uso**:
```tsx
<Dialog>
  <DialogTrigger>Abrir Modal</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Título</DialogTitle>
      <DialogDescription>Descrição</DialogDescription>
    </DialogHeader>
    Conteúdo
  </DialogContent>
</Dialog>
```

### Switch
Toggle on/off para preferências.

**Localização**: `components/ui/switch.tsx`

**Props**:
- `checked` - Estado ativo/inativo
- `onCheckedChange` - Callback ao mudar

**Uso**:
```tsx
<Switch checked={isEnabled} onCheckedChange={setIsEnabled} />
```

---

## Componentes de Autenticação

### SplashScreen
Tela inicial com logo e animação.

**Localização**: `components/auth/splash-screen.tsx`

**Props**:
- `onComplete` - Callback quando animar completa (3s)

**Features**:
- Logo VentureGeo com mascote 🦊
- Animação de pontos pulsantes
- Auto-navegação após 3 segundos

### LoginForm
Formulário de login com validação.

**Localização**: `components/auth/login-form.tsx`

**Props**:
- `onLoginSuccess(email)` - Chamado após login bem-sucedido
- `onSwitchToSignup()` - Navega para signup
- `onForgotPassword()` - Abre recuperação de senha

**Features**:
- Validação email/senha
- Toggle de visibilidade de senha
- Login social (Google)
- Link para cadastro

### SignupForm
Formulário de cadastro com validação forte.

**Localização**: `components/auth/signup-form.tsx`

**Props**:
- `onSignupSuccess(email)` - Chamado após cadastro bem-sucedido
- `onSwitchToLogin()` - Navega para login

**Features**:
- Validação de força de senha (5 níveis)
- Confirmação de senha
- Indicador visual de força
- Sugestão para usar maiúsculas, números, símbolos

### PasswordRecovery
Fluxo de recuperação de senha.

**Localização**: `components/auth/password-recovery.tsx`

**Props**:
- `onBackToLogin()` - Volta ao login
- `onSuccess()` - Chamado após sucesso

**Features**:
- Campo de email
- Mensagem de confirmação
- Validação de entrada

---

## Componentes do Dashboard

### Sidebar
Navegação lateral responsiva.

**Localização**: `components/dashboard/sidebar.tsx`

**Props**:
- `activeTab` - Tab atualmente ativa
- `onTabChange(tab)` - Callback ao mudar tab
- `onLogout()` - Callback para sair

**Features**:
- Menu responsivo (toggle em mobile)
- Highlight do item ativo em lime
- Botão logout em vermelho
- Logo VentureGeo no topo

**Itens do Menu**:
1. Minha Conta (profile)
2. Notificações (notifications)
3. Segurança (security)
4. FAQ (faq)
5. Fale Conosco (support)
6. Avaliar (rating)
7. Sobre (about)

### ProfileSection
Gerenciamento de perfil do usuário.

**Localização**: `components/dashboard/profile-section.tsx`

**Props**:
- `userEmail` - Email do usuário logado

**Features**:
- Avatar 🦊 (foto de perfil)
- Edição de Nome
- Email protegido (somente leitura)
- CPF protegido (somente leitura)
- Upload de foto
- Botão editar/salvar

### NotificationsSection
Preferências de notificações.

**Localização**: `components/dashboard/notifications-section.tsx`

**Features**:
- Toggles para App, Email, WhatsApp
- Seleção de frequência (Diária, Por Evento, Semanal)
- Descrições de cada canal
- Salva automaticamente

### SecuritySection
Gerenciamento de segurança.

**Localização**: `components/dashboard/security-section.tsx`

**Features**:
- Modal para alterar senha
- Validação de confirmação de senha
- Opções para 2FA
- Gerenciamento de dispositivos
- Feedback visual de sucesso/erro

### FAQSection
Perguntas frequentes sobre o produto.

**Localização**: `components/dashboard/faq-section.tsx`

**Features**:
- 8 perguntas pré-definidas
- Accordion expansível
- Tópicos: conquista, territórios, pontos, notificações, etc.

### SupportSection
Canais de suporte ao usuário.

**Localização**: `components/dashboard/support-section.tsx`

**Canais**:
1. Chat ao Vivo (9h-20h)
2. WhatsApp
3. Email

**Features**:
- Cards com informações de contato
- Tempos de resposta esperados
- Botões de ação para cada canal

### RatingSection
Sistema de avaliação do produto.

**Localização**: `components/dashboard/rating-section.tsx`

**Features**:
- Sistema de 5 estrelas interativo
- Campo de comentário (opcional)
- Feedback de envio bem-sucedido
- Labels de satisfação

### AboutSection
Informações sobre a startup.

**Localização**: `components/dashboard/about-section.tsx`

**Conteúdo**:
- Logo VentureGeo
- Versão (v2.0)
- Desenvolvedor (Leonardo Souza Bastos)
- Missão
- Características (lista)
- Tecnologias
- Conformidade LGPD

### AccountDeletion
Seção de exclusão de conta.

**Localização**: `components/dashboard/account-deletion.tsx`

**Props**:
- `userEmail` - Email para confirmação

**Features**:
- Modal com advertências
- Confirmação por email
- Política de permanência de 30 dias
- Feedback visual de perigo

---

## Componentes Auxiliares

### Footer
Rodapé com conformidade LGPD.

**Localização**: `components/footer.tsx`

**Features**:
- Banner de consentimento de cookies
- Links de políticas
- Informações de contato
- Seção de conformidade LGPD
- Copyright

**Seções**:
- Brand (esquerda)
- Links úteis (centro)
- Contato (direita)
- LGPD compliance
- Copyright

---

## Padrões de Componentes

### Estado de Carregamento
```tsx
<Button disabled={isLoading}>
  {isLoading ? 'Carregando...' : 'Enviar'}
</Button>
```

### Validação Visual
```tsx
{error && (
  <div className="text-red-400 text-sm">Erro: {error}</div>
)}
```

### Sucesso
```tsx
{success && (
  <div className="text-accent-lime text-sm">Sucesso!</div>
)}
```

### Campos Protegidos
```tsx
<Input disabled value={cpf} className="opacity-60" />
<p className="text-xs text-neutral-500">Não pode ser alterado</p>
```

---

## Cores Disponíveis

- `#19305A` - background (Deep Navy)
- `#CCFF00` - accent-lime
- `#00D2FF` - accent-blue
- Grays do #F9FAFB até #111827

## Tipografia

- **Headings**: Montserrat 600-800
- **Body**: Montserrat 400-500
- **Buttons**: Montserrat 600

## Espaçamento

Usar escala Tailwind padrão (4px base):
- p-2, p-4, p-6, p-8
- m-2, m-4, m-6, m-8
- gap-2, gap-4, gap-6
- etc.

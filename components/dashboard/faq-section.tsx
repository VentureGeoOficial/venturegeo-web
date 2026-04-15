'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion'

const faqItems = [
  {
    question: 'Como conquisto um território no Territory Run?',
    answer: 'Para conquistar um território, você precisa completar corridas dentro da área delimitada no mapa. A conclusão de rotas dentro do território contribui para sua progresso de conquista. Quanto mais você corre na área, mais próximo fica de conquistar o território.',
  },
  {
    question: 'Qual é a diferença entre um território conquistado e um em disputa?',
    answer: 'Um território conquistado significa que você atingiu a meta de progresso necessária. Territórios em disputa ainda estão sendo conquistados. Outros usuários também podem estar competindo pelo mesmo território, tornando a experiência mais gamificada e competitiva.',
  },
  {
    question: 'Como funciona o sistema de pontos e ranking?',
    answer: 'Você ganha pontos ao conquistar territórios, completar desafios e participar de eventos. Esses pontos são acumulados e contribuem para seu ranking na comunidade. O ranking é atualizado em tempo real e determina sua posição entre outros corredores.',
  },
  {
    question: 'Posso perder um território que já conquistei?',
    answer: 'Territórios conquistados permanecem com você, mas você pode defender seu status participando continuamente de atividades na área. Se outros usuários conquistarem mais progresso, o território pode entrar em disputa novamente.',
  },
  {
    question: 'Como as notificações funcionam?',
    answer: 'Você receberá notificações sobre progressos nos territórios, novos desafios próximos de você, eventos iminentes e atualizações do ranking. Você pode personalizar suas preferências de notificação nas configurações.',
  },
  {
    question: 'Como altero minhas informações de perfil?',
    answer: 'Acesse a seção "Minha Conta" no menu lateral. Você pode editar seu nome e foto de perfil. Email e CPF são campos protegidos e não podem ser alterados diretamente por questões de segurança.',
  },
  {
    question: 'Como faço para recuperar minha senha?',
    answer: 'Na tela de login, clique em "Esqueceu a senha?". Digite seu email e você receberá um link de recuperação. Clique no link para definir uma nova senha. O link expira em 24 horas por segurança.',
  },
  {
    question: 'Como funciona a autenticação de dois fatores (2FA)?',
    answer: '2FA adiciona uma camada extra de segurança. Após fazer login com seu email e senha, você receberá um código no seu celular. Digite esse código para completar o login. Isso protege sua conta contra acessos não autorizados.',
  },
]

export function FAQSection() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Perguntas Frequentes</CardTitle>
          <CardDescription>
            Respostas às dúvidas mais comuns sobre Territory Run e conquista de territórios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent className="text-neutral-300">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  )
}

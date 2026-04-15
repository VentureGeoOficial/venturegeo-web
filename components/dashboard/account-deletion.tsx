'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { AlertCircle, Trash2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface AccountDeletionProps {
  userEmail: string
}

export function AccountDeletion({ userEmail }: AccountDeletionProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [confirmEmail, setConfirmEmail] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const canDelete = confirmEmail === userEmail

  const handleDelete = async () => {
    if (!canDelete) return

    setIsDeleting(true)
    // Simulate API call
    setTimeout(() => {
      // In a real app, this would log the user out and redirect
      alert('Sua conta foi deletada com sucesso. Você será desconectado em 3 segundos.')
      setIsDeleting(false)
      setIsOpen(false)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <Card className="border-red-900/50">
        <CardHeader>
          <CardTitle className="text-red-400">Zona de Perigo</CardTitle>
          <CardDescription>
            Ações irreversíveis para sua conta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="destructive" className="gap-2 bg-red-900 hover:bg-red-800 border border-red-700">
                <Trash2 className="h-4 w-4" />
                Deletar Minha Conta
              </Button>
            </DialogTrigger>
            <DialogContent className="border-red-900/50">
              <DialogHeader>
                <DialogTitle className="text-red-400">Deletar Conta Permanentemente</DialogTitle>
                <DialogDescription>
                  Esta ação não pode ser desfeita. Todos os seus dados serão permanentemente deletados.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {/* Warning message */}
                <div className="flex gap-3 bg-red-900/20 border border-red-900/50 rounded-lg p-4">
                  <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                  <div className="text-sm text-red-300">
                    <p className="font-semibold mb-1">Aviso: Esta ação é permanente</p>
                    <p>Ao deletar sua conta:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
                      <li>Todos os seus territórios conquistados serão perdidos</li>
                      <li>Seu histórico de corridas será deletado</li>
                      <li>Você perderá seu ranking e pontos</li>
                      <li>Não poderemos recuperar seus dados</li>
                    </ul>
                  </div>
                </div>

                {/* Confirmation */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-300">
                    Digite seu email para confirmar: <span className="text-red-400">{userEmail}</span>
                  </label>
                  <Input
                    type="email"
                    placeholder="Digite seu email"
                    value={confirmEmail}
                    onChange={(e) => setConfirmEmail(e.target.value)}
                    className={confirmEmail === userEmail ? 'border-red-600' : ''}
                  />
                </div>

                {/* Info */}
                <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-neutral-400">
                  Se você mudar de ideia nos próximos 30 dias, podemos restaurar sua conta. Após 30 dias, sua conta será permanentemente deletada.
                </div>
              </div>

              <DialogFooter>
                <Button
                  variant="ghost"
                  onClick={() => setIsOpen(false)}
                >
                  Cancelar
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={!canDelete || isDeleting}
                  className="bg-red-900 hover:bg-red-800 border border-red-700"
                >
                  {isDeleting ? 'Deletando...' : 'Sim, Deletar Minha Conta'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Additional info */}
          <div className="mt-6 pt-6 border-t border-neutral-800">
            <h3 className="text-sm font-semibold text-neutral-300 mb-3">Antes de deletar sua conta</h3>
            <ul className="text-sm text-neutral-400 space-y-2">
              <li>• Faça download de seus dados pessoais se necessário</li>
              <li>• Avise seus amigos sobre a exclusão</li>
              <li>• Confirme que deseja realmente deletar a conta</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

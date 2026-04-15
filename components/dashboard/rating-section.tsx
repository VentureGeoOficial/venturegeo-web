'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star } from 'lucide-react'

export function RatingSection() {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (rating > 0) {
      // Simulate submission
      setTimeout(() => {
        setSubmitted(true)
        setTimeout(() => {
          setRating(0)
          setComment('')
          setSubmitted(false)
        }, 3000)
      }, 500)
    }
  }

  if (submitted) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Obrigado!</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="text-5xl">✨</div>
              <p className="text-lg text-neutral-300">
                Sua avaliação foi recebida com sucesso!
              </p>
              <p className="text-sm text-neutral-400">
                Usaremos seu feedback para melhorar o Territory Run.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Avalie o Territory Run</CardTitle>
          <CardDescription>
            Sua opinião é muito importante para nós
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Star rating */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-neutral-300">
              Qual sua avaliação?
            </label>
            <div className="flex gap-2 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-10 w-10 ${
                      star <= (hoverRating || rating)
                        ? 'fill-accent-lime text-accent-lime'
                        : 'text-neutral-600'
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <div className="text-center text-sm">
                <span className="text-accent-lime font-medium">
                  {rating === 1 && 'Muito Insatisfeito'}
                  {rating === 2 && 'Insatisfeito'}
                  {rating === 3 && 'Neutro'}
                  {rating === 4 && 'Satisfeito'}
                  {rating === 5 && 'Muito Satisfeito'}
                </span>
              </div>
            )}
          </div>

          {/* Comment */}
          <div className="space-y-2">
            <label htmlFor="comment" className="text-sm font-medium text-neutral-300">
              Comentário (opcional)
            </label>
            <textarea
              id="comment"
              placeholder="Compartilhe seus pensamentos..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full rounded-md border border-neutral-600 bg-neutral-900 px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lime focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 resize-none"
              rows={4}
            />
          </div>

          {/* Submit button */}
          <Button
            onClick={handleSubmit}
            disabled={rating === 0}
            className="w-full"
          >
            Enviar Avaliação
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

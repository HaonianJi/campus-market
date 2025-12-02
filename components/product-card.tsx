'use client'

import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Eye, Heart } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface ProductCardProps {
  product: {
    id: string
    title: string
    price: number
    originalPrice?: number
    image: string
    location: string
    condition: string
    views: number
    seller: {
      name: string
      rating: number
      avatar: string
    }
  }
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)

  return (
    <Card className={cn('group overflow-hidden border-border/50 shadow-apple hover-lift transition-apple', className)}>
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted/50">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.title}
            fill
            className="object-cover transition-all duration-500 group-hover:scale-110"
          />
          <Button
            size="icon"
            variant="secondary"
            className={cn(
              "absolute top-3 right-3 h-9 w-9 rounded-full glass-effect shadow-apple transition-all duration-300 active-press",
              isFavorited ? "opacity-100 text-destructive" : "opacity-0 group-hover:opacity-100"
            )}
            onClick={(e) => {
              e.preventDefault()
              setIsFavorited(!isFavorited)
              console.log('[v0] Product favorited:', product.id, !isFavorited)
            }}
          >
            <Heart className={cn("h-4 w-4 transition-all", isFavorited && "fill-current scale-110")} />
          </Button>
        </div>
      </Link>

      <CardContent className="p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold mb-2 line-clamp-2 transition-colors text-balance leading-tight tracking-tight group-hover:text-primary">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-2xl font-bold text-[#2563eb] tracking-tight">
            ¥{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-slate-400 line-through">
              ¥{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mb-3">
          <Badge variant="secondary" className="text-xs rounded-full bg-muted/50">
            {product.condition}
          </Badge>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span>{product.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <div className="flex items-center gap-2">
            <div className="relative h-6 w-6 rounded-full overflow-hidden ring-1 ring-border/50">
              <Image
                src={product.seller.avatar || "/placeholder.svg"}
                alt={product.seller.name}
                fill
                className="object-cover"
              />
            </div>
            <span className="text-sm text-muted-foreground">{product.seller.name}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Eye className="h-3 w-3" />
            <span>{product.views}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


'use client';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button'
//import { Badge } from '.@/components/ui/badge';
import { Badge } from '@/components/ui/badge';    
import { getBadgesForProduct } from '../lib/badgeLogic';
import ProductChatSheet from './ProductChatSheet';
import { useState } from 'react';


export default function ProductCard({ product }: { product: any }) {
  const [openChat, setOpenChat] = useState(false);

  const badges = getBadgesForProduct(product);

  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-bold">{product.name}</h3>
        <div className="flex flex-wrap gap-1 mt-2">
          {badges.map((b) => (
            <Badge key={b}>{b}</Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <p>{product.summary}</p>
        <Button className="mt-4" onClick={() => setOpenChat(true)}>
          Ask About Product
        </Button>
      </CardContent>

      {openChat && (
        <ProductChatSheet product={product} onClose={() => setOpenChat(false)} />
      )}
    </Card>
  );
}

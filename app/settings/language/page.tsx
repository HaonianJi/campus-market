'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function LanguageSettingsPage() {
  const [selectedLang, setSelectedLang] = useState('zh-CN')

  const languages = [
    { code: 'zh-CN', name: '简体中文', native: '简体中文' },
    { code: 'zh-TW', name: '繁體中文', native: '繁體中文' },
    { code: 'en', name: 'English', native: 'English' },
  ]

  const handleSelect = (code: string) => {
    setSelectedLang(code)
    console.log('[Settings] Language changed to:', code)
    alert('语言设置已保存')
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Link href="/settings">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-bold">语言设置</h1>
        </div>
      </header>

      <main className="container py-6 max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>选择语言</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className="w-full flex items-center justify-between p-4 hover:bg-muted/50 border-b last:border-0"
              >
                <span className="font-medium">{lang.native}</span>
                {selectedLang === lang.code && (
                  <Check className="h-5 w-5 text-primary" />
                )}
              </button>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

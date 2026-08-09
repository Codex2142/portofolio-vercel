import { useEffect, useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/hooks/useLanguage'

interface CodeBlockProps {
  code: string
  language?: string
  caption?: string
}

export function CodeBlock({ code, language = 'typescript', caption }: CodeBlockProps) {
  const [html, setHtml] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    let cancelled = false
    import('shiki')
      .then(({ codeToHtml }) =>
        codeToHtml(code, { lang: language, theme: 'github-dark' })
      )
      .then((result) => {
        if (!cancelled) setHtml(result)
      })
      .catch(() => {
        if (!cancelled) {
          setHtml(
            `<pre class="!bg-transparent p-4 text-sm leading-relaxed"><code>${code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`
          )
        }
      })
    return () => { cancelled = true }
  }, [code, language])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <figure className="overflow-hidden rounded-lg border border-gray-800 bg-[#0d1117]">
      <figcaption className="flex items-center justify-between border-b border-gray-800 px-4 py-2 text-xs">
        <span className="font-medium text-gray-400">{caption || language}</span>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          aria-label={t('common.code.copyCode')}
        >
          {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? t('common.code.copied') : t('common.code.copy')}
        </button>
      </figcaption>
      <div
        className={cn('overflow-x-auto p-4 text-sm [&_pre]:!bg-transparent [&_pre]:!p-0')}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  )
}

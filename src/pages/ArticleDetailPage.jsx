import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { articlesService } from '@/services/articlesService'

export default function ArticleDetailPage() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    articlesService.getArticleById(id)
      .then(setArticle)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <AppLayout>
        <div className="max-w-2xl mx-auto space-y-4">
          <Skeleton className="h-64 rounded-2xl" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <div className="space-y-2 mt-6">
            {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-4 w-full" />)}
          </div>
        </div>
      </AppLayout>
    )
  }

  if (error || !article) {
    return (
      <AppLayout>
        <div className="max-w-2xl mx-auto text-center py-20">
          <p className="text-gray-400">Article not found.</p>
          <Link to="/articles" className="text-emerald-400 mt-4 inline-block hover:underline">
            ← Back to Articles
          </Link>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <Link to="/articles" className="text-sm text-gray-500 hover:text-emerald-400 transition-colors flex items-center gap-1">
          ← Back to Articles
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Hero image */}
          <div className="relative h-64 rounded-2xl overflow-hidden mb-6">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <Badge variant="emerald">{article.category}</Badge>
            </div>
          </div>

          {/* Meta */}
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-4 flex-wrap">
            <span className="text-white font-medium">{article.author}</span>
            <span>·</span>
            <span>{article.readTime} read</span>
            <span>·</span>
            <span>{article.date}</span>
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-6">
            {article.title}
          </h1>

          {/* Content */}
          <div className="prose prose-invert max-w-none">
            {article.content.split('\n\n').map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="text-gray-300 leading-relaxed mb-4 font-body"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-white/10">
            {article.tags.map(tag => (
              <span key={tag} className="text-sm text-emerald-400 border border-emerald-500/30 rounded-full px-3 py-1">
                #{tag}
              </span>
            ))}
          </div>

          {/* Islamic closing */}
          <Card className="mt-8 text-center border-gold-500/20 bg-gold-500/5">
            <p className="text-gold-400 font-display italic text-lg">
              رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ
            </p>
            <p className="text-gray-500 text-sm mt-2">
              "Our Lord, accept from us. Indeed, You are the Hearing, the Knowing."
            </p>
          </Card>
        </motion.article>
      </div>
    </AppLayout>
  )
}

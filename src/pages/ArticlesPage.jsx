import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AppLayout } from '@/components/layout/AppLayout'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge, Tag } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { ArticleSkeleton } from '@/components/ui/Skeleton'
import { articlesService } from '@/services/articlesService'
import { useDebounce } from '@/hooks'
import { truncate } from '@/utils/helpers'

export default function ArticlesPage() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [categories, setCategories] = useState(['All'])
  const debouncedSearch = useDebounce(search, 400)

  useEffect(() => {
    setCategories(articlesService.getCategories())
  }, [])

  useEffect(() => {
    fetchArticles(1)
    setPage(1)
  }, [debouncedSearch, category])

  const fetchArticles = async (p = page) => {
    setLoading(true)
    try {
      const res = await articlesService.getArticles({ page: p, pageSize: 4, search: debouncedSearch, category })
      setArticles(res.data)
      setTotalPages(res.totalPages)
    } finally {
      setLoading(false)
    }
  }

  const handlePageChange = (p) => {
    setPage(p)
    fetchArticles(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-white">Ramadan Articles</h1>
          <p className="text-gray-400 mt-1">Curated Islamic content to enrich your Ramadan</p>
        </motion.div>

        {/* Search & Filters */}
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-64">
            <Input
              placeholder="Search articles..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              icon={<span>🔍</span>}
            />
          </div>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <Tag
              key={cat}
              active={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </Tag>
          ))}
        </div>

        {/* Articles Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => <ArticleSkeleton key={i} />)}
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">📖</p>
            <p className="text-gray-400">No articles found. Try a different search.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {articles.map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link to={`/articles/${article.id}`}>
                  <Card hover className="h-full overflow-hidden p-0">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
                      <div className="absolute bottom-3 left-4">
                        <Badge variant="emerald">{article.category}</Badge>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                        <span>{article.author}</span>
                        <span>·</span>
                        <span>{article.readTime} read</span>
                      </div>
                      <h3 className="font-display font-semibold text-white text-lg leading-snug mb-2 hover:text-emerald-400 transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {truncate(article.excerpt, 120)}
                      </p>
                      <div className="flex items-center gap-1 mt-4">
                        {article.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="text-xs text-gray-600 border border-white/10 rounded-full px-2 py-0.5">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
            >
              ← Prev
            </Button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => handlePageChange(i + 1)}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${
                  page === i + 1
                    ? 'bg-emerald-500 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
            >
              Next →
            </Button>
          </div>
        )}
      </div>
    </AppLayout>
  )
}

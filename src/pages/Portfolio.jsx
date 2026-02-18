import { Link, useSearchParams } from 'react-router-dom'
import { usePortfolio } from '../hooks/useContent'
import './Portfolio.css'

const TYPE_TITLES = { image: '图片作品集', video: 'AI 视频作品集' }
const TYPE_DESC = { image: '摄影与图片创作。', video: 'AI 生成的视频作品。' }

export default function Portfolio() {
  const [searchParams] = useSearchParams()
  const typeFilter = searchParams.get('type') || ''
  const isImage = typeFilter === 'image'
  const isVideo = typeFilter === 'video'

  const { data: portfolioItems = [], loading, error } = usePortfolio()
  const list = Array.isArray(portfolioItems) ? portfolioItems : []
  const filtered = typeFilter
    ? list.filter((item) => item.type === typeFilter)
    : list

  const title = TYPE_TITLES[typeFilter] || '作品集'
  const desc = TYPE_DESC[typeFilter] || '视频、摄影及其他创作合集。'

  return (
    <div className="portfolio-page">
      <div className="container">
        <div className="portfolio-tabs">
          <Link to="/portfolio" className={!typeFilter ? 'active' : ''}>全部</Link>
          <Link to="/portfolio?type=image" className={isImage ? 'active' : ''}>图片作品集</Link>
          <Link to="/portfolio?type=video" className={isVideo ? 'active' : ''}>AI 视频作品集</Link>
        </div>
        <h1 className="page-title">{title}</h1>
        <p className="page-desc">{desc}</p>
        {loading && <p className="content-loading">加载中…</p>}
        {error && <p className="content-error">加载失败，请刷新重试。</p>}
        {!loading && !error && (
          <div className="card-grid">
            {filtered.map((item) => (
              <Link to={`/portfolio/${item.id}`} key={item.id} className="card">
                <div className="card-media">
                  <img src={item.cover} alt={item.title} loading="lazy" />
                  {item.type === 'video' && <span className="card-badge">视频</span>}
                  {item.type === 'image' && <span className="card-badge">摄影</span>}
                </div>
                <div className="card-body">
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-desc">{item.description}</p>
                  <p className="card-meta">{item.date}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
        {!loading && !error && filtered.length === 0 && (
          <p className="content-loading">暂无该类型作品。</p>
        )}
      </div>
    </div>
  )
}

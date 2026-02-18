import { Link } from 'react-router-dom'
import { useLife } from '../hooks/useContent'
import './Life.css'

export default function Life() {
  const { data: lifePosts = [], loading, error } = useLife()
  const list = Array.isArray(lifePosts) ? lifePosts : []

  return (
    <div className="life-page">
      <div className="container">
        <h1 className="page-title">生活记录</h1>
        <p className="page-desc">日常碎片与随手记。</p>
        {loading && <p className="content-loading">加载中…</p>}
        {error && <p className="content-error">加载失败，请刷新重试。</p>}
        {!loading && !error && (
          <div className="life-grid">
            {list.map((post) => (
              <Link to={`/life/${post.id}`} key={post.id} className="life-card">
                <div className="life-card-cover">
                  <img src={post.cover} alt={post.title} loading="lazy" />
                </div>
                <div className="life-card-body">
                  <time className="life-card-date">{post.date}</time>
                  <h2 className="life-card-title">{post.title}</h2>
                  <p className="life-card-excerpt">{post.excerpt}</p>
                  <span className="life-card-tags">{post.tags?.join(' · ')}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

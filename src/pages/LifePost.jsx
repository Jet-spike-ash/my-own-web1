import { useParams, Link } from 'react-router-dom'
import { useLife } from '../hooks/useContent'
import './LifePost.css'

export default function LifePost() {
  const { id } = useParams()
  const { data: lifePosts = [], loading, error } = useLife()
  const list = Array.isArray(lifePosts) ? lifePosts : []
  const post = list.find((p) => p.id === id)

  if (loading) {
    return (
      <div className="container">
        <p className="content-loading">加载中…</p>
      </div>
    )
  }
  if (error || !post) {
    return (
      <div className="container">
        <p>{post ? '加载失败，请刷新重试。' : '未找到该记录。'}</p>
        <Link to="/life">返回生活记录</Link>
      </div>
    )
  }

  return (
    <article className="life-post">
      <div className="container">
        <Link to="/life" className="back-link">← 返回生活记录</Link>
        <header className="post-header">
          <time className="post-date">{post.date}</time>
          <h1 className="post-title">{post.title}</h1>
          {post.tags?.length > 0 && (
            <p className="post-tags">{post.tags.join(' · ')}</p>
          )}
        </header>
        {post.cover && (
          <div className="post-cover">
            <img src={post.cover} alt={post.title} />
          </div>
        )}
        <div className="post-content">
          {(post.content || '')
            .split(/\n\n+/)
            .filter(Boolean)
            .map((para, i) => (
              <p key={i}>{para}</p>
            ))}
        </div>
      </div>
    </article>
  )
}

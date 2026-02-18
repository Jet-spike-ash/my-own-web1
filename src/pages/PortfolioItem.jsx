import { useParams, Link } from 'react-router-dom'
import { usePortfolio } from '../hooks/useContent'
import './PortfolioItem.css'

function getBilibiliEmbedUrl(url) {
  const m = url.match(/(BV[\w]+)/)
  const bvid = m ? m[1] : ''
  return `https://player.bilibili.com/player.html?bvid=${bvid}&high_quality=1`
}

export default function PortfolioItem() {
  const { id } = useParams()
  const { data: portfolioItems = [], loading, error } = usePortfolio()
  const list = Array.isArray(portfolioItems) ? portfolioItems : []
  const item = list.find((i) => i.id === id)

  if (loading) {
    return (
      <div className="container">
        <p className="content-loading">加载中…</p>
      </div>
    )
  }
  if (error || !item) {
    return (
      <div className="container">
        <p>{item ? '加载失败，请刷新重试。' : '未找到该作品。'}</p>
        <Link to="/portfolio">返回作品集</Link>
      </div>
    )
  }

  const isVideo = item.type === 'video' && item.videoUrl && typeof item.videoUrl === 'string'
  const isImageGallery = item.type === 'image' && item.images?.length

  return (
    <article className="portfolio-item">
      <div className="container">
        <Link to="/portfolio" className="back-link">← 返回作品集</Link>
        <header className="item-header">
          <h1 className="item-title">{item.title}</h1>
          <p className="item-meta">{item.date} · {item.tags?.join(' · ')}</p>
        </header>

        <div className="item-media">
          {isVideo ? (
            <div className="video-wrap">
              {(item.videoUrl.includes('youtube.com') || item.videoUrl.includes('youtu.be')) ? (
                <iframe
                  src={item.videoUrl.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/')}
                  title={item.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : item.videoUrl.includes('bilibili') ? (
                <iframe
                  src={getBilibiliEmbedUrl(item.videoUrl)}
                  title={item.title}
                  frameBorder="0"
                  allowFullScreen
                />
              ) : (
                <video src={item.videoUrl} controls poster={item.cover}>
                  您的浏览器不支持视频播放。
                </video>
              )}
            </div>
          ) : isImageGallery ? (
            <div className="gallery">
              {item.images.map((src, i) => (
                <img key={i} src={src} alt={`${item.title} - ${i + 1}`} loading="lazy" />
              ))}
            </div>
          ) : (
            <img src={item.cover} alt={item.title} />
          )}
        </div>

        <div className="item-content">
          <p>{item.description}</p>
        </div>
      </div>
    </article>
  )
}

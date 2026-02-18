import { Link } from 'react-router-dom'
import { usePortfolio, useLife, useCode } from '../hooks/useContent'
import './Home.css'

export default function Home() {
  const { data: portfolioItems = [], loading: loadingPortfolio } = usePortfolio()
  const { data: lifePosts = [], loading: loadingLife } = useLife()
  const { data: codeItems = [], loading: loadingCode } = useCode()

  const list = Array.isArray(portfolioItems) ? portfolioItems : []
  const imageWorks = list.filter((i) => i.type === 'image').slice(0, 3)
  const videoWorks = list.filter((i) => i.type === 'video').slice(0, 3)
  const recentLife = (Array.isArray(lifePosts) ? lifePosts : []).slice(0, 2)
  const codeList = Array.isArray(codeItems) ? codeItems : []

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">欢迎来到我的个人空间</h1>
          <p className="hero-desc">
            这里存放我的视频与作品集，也记录一些生活日常。随意逛逛就好。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="page-title">AI图片作品集</h2>
            <Link to="/portfolio?type=image" className="section-link">查看全部 →</Link>
          </div>
          {loadingPortfolio ? (
            <p className="content-loading">加载中…</p>
          ) : imageWorks.length > 0 ? (
            <div className="card-grid">
              {imageWorks.map((item) => (
                <Link to={`/portfolio/${item.id}`} key={item.id} className="card">
                  <div className="card-media">
                    <img src={item.cover} alt={item.title} loading="lazy" />
                    <span className="card-badge">摄影</span>
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-meta">{item.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="content-loading">暂无图片作品</p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="page-title">AI 视频作品集</h2>
            <Link to="/portfolio?type=video" className="section-link">查看全部 →</Link>
          </div>
          {loadingPortfolio ? (
            <p className="content-loading">加载中…</p>
          ) : videoWorks.length > 0 ? (
            <div className="card-grid">
              {videoWorks.map((item) => (
                <Link to={`/portfolio/${item.id}`} key={item.id} className="card">
                  <div className="card-media">
                    <img src={item.cover} alt={item.title} loading="lazy" />
                    <span className="card-badge">视频</span>
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-meta">{item.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="content-loading">暂无视频作品</p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="page-title">代码</h2>
          </div>
          <p className="section-desc">项目与代码仓库，可在 <code>public/data/code.json</code> 中增删条目。</p>
          {loadingCode ? (
            <p className="content-loading">加载中…</p>
          ) : (
            <ul className="code-list">
              {codeList.map((item) => (
                <li key={item.id}>
                  {item.link ? (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="code-item">
                      <span className="code-title">{item.title}</span>
                      {item.description && <span className="code-desc">{item.description}</span>}
                    </a>
                  ) : (
                    <span className="code-item code-item-plain">
                      <span className="code-title">{item.title}</span>
                      {item.description && <span className="code-desc">{item.description}</span>}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
          {!loadingCode && codeList.length === 0 && (
            <p className="content-loading">暂无代码项目，编辑 public/data/code.json 添加。</p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="page-title">生活记录</h2>
            <Link to="/life" className="section-link">查看全部 →</Link>
          </div>
          {loadingLife ? (
            <p className="content-loading">加载中…</p>
          ) : (
            <ul className="life-list">
              {recentLife.map((post) => (
                <li key={post.id}>
                  <Link to={`/life/${post.id}`} className="life-item">
                    <span className="life-date">{post.date}</span>
                    <span className="life-title">{post.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="page-title">简历</h2>
            <Link to="/resume" className="section-link">在线浏览 →</Link>
          </div>
          <p className="resume-intro">可在本站直接浏览或下载我的简历 PDF。</p>
          <Link to="/resume" className="resume-cta">查看简历</Link>
        </div>
      </section>
    </div>
  )
}

import './Resume.css'

// 简历 PDF 放在 public/resume.pdf，构建后可通过 /resume.pdf 访问
const RESUME_PDF = '/resume.pdf'

export default function Resume() {
  return (
    <div className="resume-page">
      <div className="container">
        <header className="resume-header">
          <h1 className="page-title">简历</h1>
          <a
            href={RESUME_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-download"
          >
            在新标签页打开 / 下载
          </a>
        </header>
        <div className="resume-embed-wrap">
          <iframe
            src={`${RESUME_PDF}#view=FitH`}
            title="简历 PDF"
            className="resume-iframe"
          />
        </div>
        <p className="resume-hint">
          若无法显示，请点击上方「在新标签页打开 / 下载」查看或保存简历。
        </p>
      </div>
    </div>
  )
}

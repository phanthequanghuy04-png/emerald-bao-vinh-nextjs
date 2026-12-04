import Link from 'next/link'

export default function NotFound() {
  return (
    <main id="main" className="page">
      <div className="glass">
        <h1>Không tìm thấy trang</h1>
        <p>Đường dẫn bạn mở không còn tồn tại.</p>
        <Link href="/" className="btn-primary">
          ← Về trang chủ
        </Link>
      </div>
    </main>
  )
}

import './BordeRotating.css'

function RotatingBorderCard({ children, className = '' }) {
  return (
    <div className={`rotating-card ${className}`}>
      <div className="rotating-card__inner">
        {children}
      </div>
    </div>
  )
}

export default RotatingBorderCard
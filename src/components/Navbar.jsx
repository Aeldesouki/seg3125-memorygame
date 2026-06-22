import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          Pairwise<span className="dot">.</span>
        </Link>
      </div>
    </nav>
  )
}

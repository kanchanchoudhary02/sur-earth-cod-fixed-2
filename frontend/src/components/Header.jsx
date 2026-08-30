import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { categories, subCategories } from '../data/categories'

import Icon from './Icon'

export default function Header({
  search,
  setSearch,
  mobile,
  setMobile,
  cartCount,
  wishlistCount,
  openCart
}) {
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)

    window.addEventListener('scroll', fn)

    return () => {
      window.removeEventListener('scroll', fn)
    }
  }, [])

  const go = (path) => {
    navigate(path)
    setMobile(false)
  }

  const submit = (e) => {
    e.preventDefault()
    navigate(`/search?q=${encodeURIComponent(search)}`)
  }

  return (
    <header
      className={`site-header ${
        scrolled ? 'header-scrolled' : ''
      }`}
    >
      <div className="header-inner">

        {/* Mobile Menu */}
        <button
          className="mobile-trigger"
          onClick={() => setMobile(!mobile)}
          aria-label="Open menu"
        >
          <Icon name="menu" />
        </button>

        {/* Logo */}
        <button
          className="brand"
          onClick={() => go('/')}
          aria-label="Sur-Earth home"
        >
          <img
            src="/assets/images/logo/Sur Earth  final logo curve (1).png"
            alt="Sur-Earth"
          />
        </button>

        {/* Navigation */}
        <nav
          className={`main-nav ${
            mobile ? 'is-open' : ''
          }`}
        >

          <button onClick={() => go('/')}>
            Home
          </button>

          {/* Shop */}
          <div className="nav-parent">

            <button className="active-nav">
              Shop
              <Icon
                name="chevron"
                size={13}
              />
            </button>

            <div className="mega-menu">

              {categories.map((category) => {
                const categorySubs =
                  subCategories?.[category.title] || []

                return (
                  <div
                    key={category.id}
                    className={`mega-item ${
                      categorySubs.length > 0
                        ? 'has-sub'
                        : ''
                    }`}
                  >

                    <button
                      onClick={() =>
                        go(
                          `/shop?category=${encodeURIComponent(
                            category.title
                          )}`
                        )
                      }
                    >
                      <span>
                        {category.title}
                      </span>

                      {categorySubs.length > 0 && (
                        <span>›</span>
                      )}
                    </button>

                    {categorySubs.length > 0 && (
                      <div className="sub-menu">

                        {categorySubs.map(
                          (item, index) => {

                            const itemTitle =
                              typeof item === 'object'
                                ? item.title
                                : item

                            const itemKey =
                              typeof item === 'object'
                                ? item.id ||
                                  `${category.id}-${index}`
                                : `${category.id}-${item}`

                            return (
                              <button
                                key={itemKey}
                                onClick={() =>
                                  go(
                                    `/shop?category=${encodeURIComponent(
                                      itemTitle
                                    )}`
                                  )
                                }
                              >
                                {itemTitle}
                              </button>
                            )
                          }
                        )}

                      </div>
                    )}

                  </div>
                )
              })}

            </div>
          </div>

          {/* Contact */}
          <button
            onClick={() => go('/contact-us')}
          >
            Contact
          </button>

        </nav>

        {/* Header Actions */}
        <div className="header-actions">

          {/* Search */}
          <form
            className="search-box"
            onSubmit={submit}
          >
            <Icon
              name="search"
              size={18}
            />

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search the edit..."
            />
          </form>

          {/* Account */}
          <button
            className="icon-button"
            title="Account"
            onClick={() => go('/login')}
          >
            <Icon name="user" />
          </button>

          {/* Wishlist */}
          <button
            className="icon-button badge-wrap"
            title="Wishlist"
            onClick={() => go('/wishlist')}
          >
            <Icon name="heart" />

            {wishlistCount > 0 && (
              <b>{wishlistCount}</b>
            )}
          </button>

          {/* Cart */}
          <button
            className="icon-button badge-wrap"
            title="Cart"
            onClick={openCart}
          >
            <Icon name="bag" />

            {cartCount > 0 && (
              <b>{cartCount}</b>
            )}
          </button>

        </div>

      </div>
    </header>
  )
}
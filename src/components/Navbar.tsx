import { type FocusEvent, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_MENUS } from '../data/navigation';
import type { NavMenu } from '../types';
import { assetUrl } from '../utils/assets';
import { ArrowRightIcon, ChevronDownIcon, CloseIcon, MenuIcon } from './ui/Icons';

function isCurrent(menu: NavMenu, pathname: string): boolean {
  return menu.match.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

function MenuLinks({ menu, onNavigate }: { menu: NavMenu; onNavigate: () => void }) {
  return (
    <>
      <div className="menu-groups">
        {menu.groups?.map((group, index) => (
          <div key={group.title ?? index} className="menu-group">
            {group.title && <p className="menu-title">{group.title}</p>}
            <ul>
              {group.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} onClick={onNavigate}>
                    {link.title}
                    {link.description && <small>{link.description}</small>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {menu.footer && (
        <Link className="menu-footer" to={menu.footer.to} onClick={onNavigate}>
          {menu.footer.title}
          <ArrowRightIcon size={16} />
        </Link>
      )}
    </>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  function closeAll() {
    setOpenMenu(null);
    setDrawerOpen(false);
  }

  useEffect(closeAll, [pathname]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeAll();
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-locked', drawerOpen);
    return () => document.body.classList.remove('is-locked');
  }, [drawerOpen]);

  function handleBlur(event: FocusEvent<HTMLLIElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setOpenMenu(null);
    }
  }

  return (
    <header className="site-nav">
      <div className="wrap nav-inner">
        <Link className="brand" to="/" aria-label="Appwedo home" onClick={closeAll}>
          <img src={assetUrl('asset/img/appwedo-logo.png')} alt="" width={170} height={165} />
          <span>appwedo</span>
        </Link>

        <div className="nav-pill">
          <nav className="nav-desktop" aria-label="Primary">
            <ul>
              {NAV_MENUS.map((menu) => {
                const isOpen = openMenu === menu.label;
                return (
                  <li
                    key={menu.label}
                    className={`nav-item${isOpen ? ' is-open' : ''}${isCurrent(menu, pathname) ? ' is-current' : ''}`}
                    onMouseEnter={() => setOpenMenu(menu.groups ? menu.label : null)}
                    onMouseLeave={() => setOpenMenu(null)}
                    onBlur={handleBlur}
                  >
                    <Link className="nav-link" to={menu.to} onClick={closeAll}>
                      {menu.label}
                    </Link>
                    {menu.groups && (
                      <>
                        <button
                          type="button"
                          className="nav-expand"
                          aria-label={`${menu.label} menu`}
                          aria-expanded={isOpen}
                          onClick={() => setOpenMenu(isOpen ? null : menu.label)}
                        >
                          <ChevronDownIcon size={15} />
                        </button>
                        <div className={`menu menu-${menu.groups.length}`}>
                          <div className="menu-panel">
                            <MenuLinks menu={menu} onNavigate={closeAll} />
                          </div>
                        </div>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link className="nav-cta" to="/inquiry" onClick={closeAll}>
            Get a quote
          </Link>
        </div>

        <button
          className="nav-toggle"
          type="button"
          aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={drawerOpen}
          aria-controls="nav-drawer"
          onClick={() => setDrawerOpen((open) => !open)}
        >
          {drawerOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {drawerOpen && (
        <nav className="nav-drawer" id="nav-drawer" aria-label="Mobile">
          {NAV_MENUS.map((menu) =>
            menu.groups ? (
              <details key={menu.label} name="mobile-nav">
                <summary>
                  {menu.label}
                  <ChevronDownIcon size={18} />
                </summary>
                <MenuLinks menu={menu} onNavigate={closeAll} />
              </details>
            ) : (
              <Link key={menu.label} className="drawer-link" to={menu.to} onClick={closeAll}>
                {menu.label}
              </Link>
            )
          )}
          <Link className="btn btn-primary btn-full" to="/inquiry" onClick={closeAll}>
            Get a quote
          </Link>
        </nav>
      )}
    </header>
  );
}

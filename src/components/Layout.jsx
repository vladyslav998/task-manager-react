import { NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from './Icon';

export default function Layout({ onAdd }) {
  const { pathname } = useLocation();
  const pageName =
    pathname === '/'
      ? 'Огляд'
      : pathname === '/tasks'
        ? 'Завдання'
        : pathname.startsWith('/tasks/')
          ? 'Деталі завдання'
          : 'Сторінка не знайдена';
  const date = new Intl.DateTimeFormat('uk-UA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Перейти до вмісту
      </a>
      <aside className="sidebar">
        <NavLink className="brand" to="/" aria-label="Крок — головна">
          <span className="brand-mark">
            <Icon name="layers" size={25} />
          </span>
          <span>
            Крок<span className="brand-dot">.</span>
          </span>
        </NavLink>
        <div className="nav-caption">Робочий простір</div>
        <nav className="side-nav" aria-label="Основна навігація">
          <NavLink to="/" end>
            <Icon name="grid" /> <span>Огляд</span>
          </NavLink>
          <NavLink to="/tasks">
            <Icon name="list" /> <span>Завдання</span>
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <span className="workspace-icon">
            <Icon name="layers" size={19} />
          </span>
          <div>
            <strong>Мій простір</strong>
            <small>Особистий менеджер</small>
          </div>
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Робочий простір</span>
            <Icon name="arrow" size={15} />
            <strong>{pageName}</strong>
          </div>
          <div className="top-date">
            <Icon name="calendar" size={17} />
            {date}
          </div>
        </header>
        <main id="main" className="content">
          <Outlet context={{ onAdd }} />
        </main>
      </div>
    </div>
  );
}

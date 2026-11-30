import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../imgs/novalogo.png'
import { useRole } from '../../context/useRole'
import BotaoTema from '../botaotema/botaotema'
import styles from './header.module.css'

interface HeaderProps {
  perfil: 'free' | 'cont'
  setPerfil: (p: 'free' | 'cont') => void
}

export default function Header({ perfil, setPerfil }: HeaderProps) {
  const [menuA, setMenuA] = useState(false)
  const [dropdownAberto, setDropdownAberto] = useState(false)
  const [rolou, setRolou] = useState(false)
  const navigate = useNavigate()
  const { role } = useRole()

  // Sombra ao rolar
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  return (
    <header className={`${styles.cabe} ${rolou ? styles.cabeRolou : ''}`}>

      <Link to="/" className={styles.logo}>
        <img src={logo} alt=""/>
        <span className={styles.logoTexto}>Contrate Já</span>
      </Link>

      <div className={styles.perfil}>
        <div className={`${styles.slider} ${perfil === 'cont' ? styles.sliderDireita : ''}`}></div>
        <button
          className={`${styles.frebu} ${perfil === 'free' ? styles.ativo : ''}`}
          onClick={() => setPerfil('free')}>Seja Freelancer</button>
        <button
          className={`${styles.conbu} ${perfil === 'cont' ? styles.ativo : ''}`}
          onClick={() => setPerfil('cont')}>Seja Contratante</button>
      </div>

      <nav className={styles.menu}>
        <a href="#como-funciona">Como Funciona</a>
        <a href="#diferenciais">Por que ContrateJá</a>
        <a href="#contato">Contato</a>
      </nav>

      <div
        className={styles.login}
        onMouseEnter={() => perfil === 'cont' && setDropdownAberto(true)}
        onMouseLeave={() => setDropdownAberto(false)}
      >
        <BotaoTema className={styles.tema} />
        {/* Logado */}
        {role ? (
          <button className={styles.btnCad} onClick={() => navigate(`/${role}`)}>Minha área</button>
        ) : (
          <>
            <button className={styles.btnEnt} onClick={() => navigate('/login')}>Entrar</button>
            <button className={styles.btnCad} onClick={() => navigate('/cadastro')}>Cadastrar</button>
          </>
        )}

        {!role && dropdownAberto && (
          <div className={styles.dropdown}>
            <Link to="/cadastro" onClick={() => setDropdownAberto(false)}>Postar projetos</Link>
            <Link to="/cadastro" onClick={() => setDropdownAberto(false)}>Contratar freelancers</Link>
          </div>
        )}
      </div>

      <button
        className={styles.hamburguer}
        aria-label="Menu"
        aria-expanded={menuA}
        onClick={() => setMenuA(!menuA)}>
        {menuA ? <X size={24} strokeWidth={2.2} /> : <Menu size={24} strokeWidth={2.2} />}
      </button>

      {menuA && (
        <nav className={styles.menucel} aria-label="Menu">
          {/* No celular, a escolha de perfil e o tema moram aqui (no topo não cabem) */}
          <div className={styles.menucelPerfil} role="group" aria-label="Você quer">
            <button
              type="button"
              className={perfil === 'free' ? styles.menucelAtivo : ''}
              aria-pressed={perfil === 'free'}
              onClick={() => { setPerfil('free'); setMenuA(false) }}>Seja Freelancer</button>
            <button
              type="button"
              className={perfil === 'cont' ? styles.menucelAtivo : ''}
              aria-pressed={perfil === 'cont'}
              onClick={() => { setPerfil('cont'); setMenuA(false) }}>Seja Contratante</button>
          </div>
          <a href="#como-funciona" onClick={() => setMenuA(false)}>Como Funciona</a>
          <a href="#diferenciais" onClick={() => setMenuA(false)}>Por que ContrateJá</a>
          <a href="#contato" onClick={() => setMenuA(false)}>Contato</a>
          <div className={styles.menucelTema}>
            <span>Tema</span>
            <BotaoTema className={styles.tema} />
          </div>
        </nav>
      )}

    </header>
  )
}
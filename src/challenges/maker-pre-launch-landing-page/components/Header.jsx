import logo from "../assets/logo.svg";
import "./Header.css";

export function Header() {
  return (
    <header className="mpl-header">
      <div className="mpl-container mpl-header__inner">
        <img src={logo} alt="Maker" className="mpl-header__logo" />
      </div>
    </header>
  );
}

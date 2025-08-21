import { NavLink } from 'react-router-dom';

function NabBar() {
  return (
    <div>
      <div>navBar</div>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/registerForm">Register</NavLink>
        <NavLink to="/login"> Login</NavLink>
      </nav>
    </div>
  );
}

export default NabBar;

import { FaGithub, FaLinkedin } from "react-icons/fa";
const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white shadow z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <h1 className="font-bold text-xl text-blue-600">Praveen</h1>
        <div className="hidden md:flex gap-6 font-medium">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
  <a
    href="https://github.com/Praveenk-coder"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-700 hover:text-black transition"
  >
    <FaGithub size={28} />
  </a>

  <a
    href="https://www.linkedin.com/in/praveen-kusume"
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-600 hover:text-blue-800 transition"
  >
    <FaLinkedin size={28} />
  </a>

        </div>
      </div>
    </nav>
  );
};
export default Navbar;

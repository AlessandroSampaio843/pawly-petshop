import React, { useState } from 'react'
import { Dog, Menu, X } from 'lucide-react'

function Navbar({ onBookingClick }) {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <nav className="bg-white shadow-md py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Dog className="text-blue-500 w-8 h-8" />
          <span className="text-2xl font-bold text-gray-800 tracking-tight">
            PetPulse<span className="text-blue-500">.</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-gray-600 font-medium">
          <button onClick={() => scrollToSection('inicio')} className="hover:text-blue-500 transition-colors">Início</button>
          <button onClick={() => scrollToSection('servicos')} className="hover:text-blue-500 transition-colors">Serviços</button>
          <button onClick={() => scrollToSection('sobre')} className="hover:text-blue-500 transition-colors">Sobre</button>
          <button onClick={() => scrollToSection('contato')} className="hover:text-blue-500 transition-colors">Contato</button>
        </div>

        {/* Booking Button */}
        <button 
          onClick={onBookingClick}
          className="hidden md:flex bg-blue-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-600 transition-all shadow-lg items-center gap-2"
        >
          📅 Agendar
        </button>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 pb-4 space-y-3 border-t pt-4">
          <button onClick={() => scrollToSection('inicio')} className="block w-full text-left hover:text-blue-500 font-medium">Início</button>
          <button onClick={() => scrollToSection('servicos')} className="block w-full text-left hover:text-blue-500 font-medium">Serviços</button>
          <button onClick={() => scrollToSection('sobre')} className="block w-full text-left hover:text-blue-500 font-medium">Sobre</button>
          <button onClick={() => scrollToSection('contato')} className="block w-full text-left hover:text-blue-500 font-medium">Contato</button>
          <button 
            onClick={() => { onBookingClick(); setIsOpen(false) }}
            className="w-full bg-blue-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-600 mt-2"
          >
            Agendar
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar

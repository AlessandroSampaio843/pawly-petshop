import React from 'react'
import { Dog, Mail, Share2, Heart } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Dog className="w-6 h-6" />
              <span className="text-xl font-bold">PetPulse.</span>
            </div>
            <p className="text-gray-400">Cuidado de qualidade para seu melhor amigo.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#inicio" className="hover:text-white transition">Início</a></li>
              <li><a href="#servicos" className="hover:text-white transition">Serviços</a></li>
              <li><a href="#sobre" className="hover:text-white transition">Sobre</a></li>
              <li><a href="#contato" className="hover:text-white transition">Contato</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Serviços</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Banho e Tosa</a></li>
              <li><a href="#" className="hover:text-white transition">Consulta Veterinária</a></li>
              <li><a href="#" className="hover:text-white transition">Cuidados de Saúde</a></li>
              <li><a href="#" className="hover:text-white transition">Adestramento</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-lg mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition"><Mail size={24} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><Share2 size={24} /></a>
              <a href="#" className="text-gray-400 hover:text-white transition"><Heart size={24} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 PetPulse. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

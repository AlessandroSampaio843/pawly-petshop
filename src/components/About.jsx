import React from 'react'
import { motion } from 'framer-motion'
import { Award, Users, Clock, MapPin } from 'lucide-react'

function About() {
  const stats = [
    { icon: Award, label: 'Anos de Experiência', value: '15+' },
    { icon: Users, label: 'Clientes Felizes', value: '2000+' },
    { icon: Clock, label: 'Atendimento 24h', value: 'Emergências' },
    { icon: MapPin, label: 'Unidades', value: '3' }
  ]

  return (
    <section id="sobre" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Sobre a PetPulse</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Desde 2009, a PetPulse é referência em cuidados veterinários e estética pet na região. Com uma equipe de profissionais experientes e apaixonados por animais, garantimos o melhor atendimento para seu melhor amigo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 my-16">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <Icon className="w-12 h-12 text-blue-500" />
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-12 rounded-2xl shadow-xl"
        >
          <h3 className="text-3xl font-bold mb-4">Por que escolher a PetPulse?</h3>
          <ul className="space-y-3 text-lg">
            <li>✨ Equipe de veterinários especializados</li>
            <li>✨ Instalações modernas e seguras</li>
            <li>✨ Atendimento personalizado e carinhoso</li>
            <li>✨ Tecnologia avançada em diagnósticos</li>
            <li>✨ Preços acessíveis e planos flexíveis</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

export default About

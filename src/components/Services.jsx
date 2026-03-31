import React from 'react'
import { motion } from 'framer-motion'
import { Scissors, Stethoscope, Heart, Smile } from 'lucide-react'

function Services() {
  const services = [
    {
      icon: Scissors,
      title: 'Banho e Tosa',
      description: 'Cuidados completos de higiene e estética para deixar seu pet irresistível.',
      color: 'bg-blue-100'
    },
    {
      icon: Stethoscope,
      title: 'Consultas Veterinárias',
      description: 'Atendimento veterinário profissional e completo para a saúde do seu companion.',
      color: 'bg-green-100'
    },
    {
      icon: Heart,
      title: 'Cuidados de Saúde',
      description: 'Vacinação, vermifugação e prevenção de doenças com excelência.',
      color: 'bg-red-100'
    },
    {
      icon: Smile,
      title: 'Adestramento',
      description: 'Treinamento comportamental para um pet mais feliz e bem comportado.',
      color: 'bg-yellow-100'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    hover: {
      y: -10,
      transition: { duration: 0.3 },
    },
  }

  return (
    <section id="servicos" className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Nossos Serviços</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Oferecemos uma variedade completa de serviços para cuidar do seu pet com qualidade e carinho.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.div 
                key={idx}
                variants={cardVariants}
                whileHover="hover"
                className={`${service.color} p-8 rounded-2xl shadow-lg cursor-pointer`}
              >
                <Icon className="w-12 h-12 text-gray-800 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Services

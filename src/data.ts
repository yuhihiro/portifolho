// Todo o conteúdo do portfólio fica aqui: edite este arquivo para atualizar o site.

const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`

export const profile = {
  name: 'Yukihiro Kubo',
  firstName: 'Yukihiro',
  lastName: 'Kubo',
  initials: 'YK',
  role: 'Desenvolvedor Full Stack',
  focus: 'UI/UX',
  location: 'Brasil',
  photo: asset('foto-perfil.webp'),
  email: 'matheusptc854@gmail.com',
  phone: '+55 34 99952-7349',
  phoneHref: 'https://wa.me/5534999527349',
  github: 'https://github.com/yuhihiro',
  linkedin: 'https://www.linkedin.com/in/matheus-yukihiro-416640239/',
}

export const stats = [
  { value: '5', suffix: 'anos', label: 'de experiência com código' },
  { value: '3', suffix: 'anos', label: 'criando bots para Discord' },
  { value: '3', suffix: 'projetos', label: 'web e mobile em destaque' },
]

export const skills = [
  {
    name: 'Frontend',
    description: 'Interfaces rápidas, acessíveis e responsivas.',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
  },
  {
    name: 'Backend',
    description: 'APIs e regras de negócio robustas.',
    items: ['Node.js', 'Express.js', 'Java', 'PostgreSQL'],
  },
  {
    name: 'Mobile',
    description: 'Apps multiplataforma com experiência nativa.',
    items: ['Flutter', 'Dart', 'React Native'],
  },
  {
    name: 'Integrações',
    description: 'Pagamentos e maquininhas POS.',
    items: ['API SIPAG', 'Sicredi POS', 'Git'],
  },
]

export const experiences = [
  {
    title: 'Analista de Desenvolvimento',
    company: 'Zix Informática',
    period: 'Atual · 1 ano e 7 meses',
    type: 'Tempo integral',
    current: true,
    description: [
      'Desenvolvimento de aplicações web com React, TypeScript e Node.js',
      'Criação de interfaces responsivas e intuitivas com foco em UX/UI',
      'Implementação de APIs RESTful e integração com bancos de dados',
      'Colaboração com equipes multidisciplinares em metodologias ágeis',
      'Manutenção e otimização de sistemas existentes',
    ],
  },
  {
    title: 'Desenvolvedor de Bots Discord',
    company: 'Freelance',
    period: '3 anos',
    type: 'Autônomo',
    current: false,
    description: [
      'Bots personalizados para servidores Discord com Discord.js',
      'Sistemas de moderação automática e gerenciamento de comunidades',
      'Comandos personalizados e integrações com APIs',
      'Sistemas de níveis, economia e jogos para servidores',
      'Manutenção e suporte para vários servidores ao mesmo tempo',
    ],
  },
  {
    title: 'Estagiário em Desenvolvimento',
    company: 'Natura',
    period: 'Início da carreira',
    type: 'Estágio',
    current: false,
    description: [
      'Primeira experiência profissional com desenvolvimento de software',
      'Aprendizado de tecnologias web e boas práticas de desenvolvimento',
      'Participação em projetos de inovação e sustentabilidade',
      'Trabalho em equipe e base sólida em programação e lógica',
    ],
  },
]

export type Project = {
  title: string
  category: string
  description: string
  technologies: string[]
  highlights: string[]
  image?: string
  imageFit?: 'cover' | 'contain'
  imageBg?: string
  video?: string
  link?: string
}

export const projects: Project[] = [
  {
    title: 'Zix Card',
    category: 'Sistema Web',
    description:
      'Sistema completo de cartões digitais com React, TypeScript e Java Spring Boot. Interface moderna e responsiva para o gerenciamento de cartões empresariais.',
    technologies: ['React', 'TypeScript', 'Java Spring Boot', 'Tailwind CSS', 'PostgreSQL'],
    highlights: ['Interface moderna', 'Backend robusto', 'Tipagem ponta a ponta'],
    video: asset('screen-capture.webm'),
    link: 'https://github.com/yuhihiro',
  },
  {
    title: 'ZixFood',
    category: 'App Mobile',
    description:
      'App de delivery de comida em Flutter e Dart, com integração completa à API SIPAG para pagamentos em máquinas POS.',
    technologies: ['Flutter', 'Dart', 'API SIPAG', 'POS'],
    highlights: ['Pagamento POS', 'Integração SIPAG'],
    image: asset('zixfood.png'),
    imageFit: 'cover',
  },
  {
    title: 'ZixCard Eventos',
    category: 'App Mobile',
    description:
      'App para gestão de eventos e cartões digitais em Flutter e Dart, com pagamentos via APIs SIPAG e Sicredi.',
    technologies: ['Flutter', 'Dart', 'API SIPAG', 'Sicredi POS'],
    highlights: ['Pagamentos em eventos', 'SIPAG + Sicredi'],
    image: asset('logo.png'),
    imageFit: 'contain',
    imageBg: '#ffffff',
  },
]

export const navItems = [
  { name: 'Sobre', id: 'about' },
  { name: 'Stack', id: 'skills' },
  { name: 'Experiência', id: 'experience' },
  { name: 'Projetos', id: 'projects' },
  { name: 'Contato', id: 'contact' },
]

import React from 'react';
import { ExternalLink, BookOpen, Palette, Compass, Wrench, Book } from 'lucide-react';

export const ResourcesShowcase: React.FC = () => {
  const inspirations = [
    {
      name: 'Mobbin',
      desc: 'O maior arquivo de design móvel e web do mundo. Excelente para estudar fluxos reais de UX (login, checkout, onboarding) de grandes apps.',
      url: 'https://mobbin.com/',
      category: 'Fluxos de App & Web'
    },
    {
      name: 'Awwwards',
      desc: 'Portal de premiação dos sites mais criativos e inovadores do mundo. Ótimo para ver o que há de melhor em animações, transições e interações.',
      url: 'https://www.awwwards.com/',
      category: 'Inovação Visual'
    },
    {
      name: 'Dribbble',
      desc: 'A principal rede social de designers gráficos e de UI. Perfeito para buscar referências de esquemas de cores, ilustrações e layouts de cards.',
      url: 'https://dribbble.com/',
      category: 'Conceitos de UI'
    },
    {
      name: 'Behance',
      desc: 'Rede da Adobe focada em portfólios criativos completos. Ideal para estudar estudos de caso detalhados de Design Systems e identidades visuais.',
      url: 'https://www.behance.net/',
      category: 'Design Systems'
    }
  ];

  const tools = [
    {
      name: 'Coolors',
      desc: 'Gerador de paletas cromáticas ultra-rápido. Permite criar combinações harmoniosas e checar contraste de acessibilidade para textos.',
      url: 'https://coolors.co/',
      icon: <Palette className="h-5 w-5 text-indigo-500" />
    },
    {
      name: 'Google Fonts',
      desc: 'O maior repositório gratuito de fontes web. Permite baixar famílias tipográficas e estudar pareamentos clássicos (ex: Montserrat + Inter).',
      url: 'https://fonts.google.com/',
      icon: <Wrench className="h-5 w-5 text-emerald-500" />
    },
    {
      name: 'SVG Repo',
      desc: 'Mais de 500 mil vetores e ícones SVG gratuitos prontos para uso. Útil para baixar ilustrações leves e limpas para Empty States.',
      url: 'https://www.svgrepo.com/',
      icon: <Compass className="h-5 w-5 text-amber-500" />
    },
    {
      name: 'Figma',
      desc: 'A ferramenta de design colaborativo líder de mercado. Essencial para criar wireframes, protótipos e alinhar layouts antes de codificar.',
      url: 'https://www.figma.com/',
      icon: <BookOpen className="h-5 w-5 text-rose-500" />
    }
  ];

  const books = [
    {
      title: 'Refactoring UI',
      author: 'Steve Schoger & Adam Wathan',
      desc: 'O melhor livro de design de interface voltado estritamente para desenvolvedores. Ensina regras práticas de UI sem teorias complexas.',
      badge: 'Altamente Recomendado'
    },
    {
      title: 'Não Me Faça Pensar',
      author: 'Steve Krug',
      desc: 'Um clássico absoluto sobre usabilidade web. Ensina como projetar páginas intuitivas que os usuários conseguem navegar sem ler instruções.',
      badge: 'Bíblia de UX'
    },
    {
      title: 'O Design do Dia a Dia',
      author: 'Don Norman',
      desc: 'Explica a psicologia por trás da interação entre humanos e objetos. Introduz conceitos cruciais como affordances e feedbacks.',
      badge: 'Teoria do Design'
    },
    {
      title: 'Laws of UX',
      author: 'Jon Yablonski',
      desc: 'Reúne as principais leis da psicologia aplicadas ao design de interfaces (como a Lei de Fitts, Lei de Hick e Efeito Von Restorff).',
      badge: 'Psicologia de UI'
    }
  ];

  return (
    <div className="space-y-8 animate-scale-in">
      
      {/* SECTION 1: INSPIRATION PORTALS */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Compass className="h-5 w-5 text-indigo-650" />
            Portais de Inspiração Visual
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Plataformas líderes de mercado para buscar ideias de layouts, fluxos de navegação e conceitos artísticos modernos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {inspirations.map((item) => (
            <div 
              key={item.name} 
              className="border border-slate-200 hover:border-indigo-500 rounded-xl p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between bg-white group"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold tracking-wider uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                </div>
                <h4 className="text-base font-bold text-slate-800">{item.name}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1.5 py-1.5 w-full bg-slate-100 hover:bg-indigo-600 hover:text-white text-xs font-bold text-slate-700 rounded-lg transition-all cursor-pointer shadow-sm"
              >
                <span>Visitar Portal</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: UTILITY TOOLS */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Wrench className="h-5 w-5 text-emerald-650" />
            Caixa de Ferramentas do Desenvolvedor
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Geradores de paletas, tipografias e editores de vetor essenciais para agilizar o processo criativo no dia a dia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool) => (
            <div 
              key={tool.name} 
              className="border border-slate-200 hover:border-emerald-500 rounded-xl p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between bg-white text-center items-center group"
            >
              <div className="p-3 bg-slate-50 rounded-full border border-slate-100 mb-3 group-hover:scale-110 transition-transform">
                {tool.icon}
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-slate-800">{tool.name}</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed min-h-[50px]">{tool.desc}</p>
              </div>
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-1 py-1.5 w-full bg-slate-100 hover:bg-emerald-600 hover:text-white text-[11px] font-bold text-slate-700 rounded-lg transition-all cursor-pointer"
              >
                <span>Abrir Ferramenta</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: BOOKS */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Book className="h-5 w-5 text-rose-650" />
            Biblioteca e Leituras de Cabeceira
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Indicações literárias fundamentais recomendadas para que Lucas possa estudar a fundo a ciência da interface e da usabilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {books.map((book) => (
            <div 
              key={book.title} 
              className="border border-slate-200 hover:border-rose-500 rounded-xl p-5 hover:shadow-md transition-all duration-300 bg-slate-550/5 flex gap-4"
            >
              <div className="p-3 bg-rose-50 rounded-lg border border-rose-100 text-rose-600 h-fit shrink-0">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-850">{book.title}</h4>
                  <span className="text-[9px] font-bold tracking-wider uppercase text-rose-700 bg-rose-50 border border-rose-150 px-1.5 py-0.5 rounded">
                    {book.badge}
                  </span>
                </div>
                <span className="text-[10px] text-slate-450 font-semibold block">Autor: {book.author}</span>
                <p className="text-xs text-slate-600 leading-relaxed">{book.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

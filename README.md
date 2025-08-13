# AI Workshop - Teaching & Learning with AI

A production-ready, responsive web application that guides faculty through the workshop: "Teaching & Learning with AI — From Critical Thinking to Workflow Automation."

## Features

- **Interactive Workshop Modules**: 4 comprehensive parts covering mindset, critical thinking, AI literacy, and workflow automation
- **Real-time Progress Tracking**: Monitor completion across all sections with visual progress indicators
- **Interactive Tools**: Prompt crafting sandbox, fact-checking simulator, time reallocation planner, and workflow builder
- **COSTAATT Branding**: Fully integrated with College of Science, Technology & Applied Arts of Trinidad & Tobago
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between themes for optimal viewing experience
- **Local Storage**: All progress and notes are saved locally in your browser

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS with custom design system
- **State Management**: Zustand for lightweight state management
- **Charts**: Recharts for data visualization
- **UI Components**: Custom component library with Radix UI primitives
- **Icons**: Lucide React for consistent iconography
- **PDF Generation**: jsPDF for exporting resources
- **Calendar Export**: ICS format for scheduling

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-workshop-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## Workshop Structure

### Part 1: Mindset & Critical Thinking
- Understanding metacognitive laziness
- Critical thinking check widget with community data
- Interactive reflection exercises

### Part 2: Teaching Students to Think with AI
- **Prompt Crafting Sandbox**: Interactive prompt improvement with live scoring
- **AI Confidence Check Simulator**: Fact-checking practice with CRAAP methodology
- **Time Reallocation Planner**: Identify automation opportunities and plan high-impact activities

### Part 3: Workflow Automation
- Chaos→Click live demo with visual pipeline builder
- Workflow remix builder for custom automation
- Export options including JSON, Markdown, and printable PDF cards

### Part 4: Wrap-up & Resources
- Interactive resource kit with downloadable materials
- Quick start pack compilation
- Workshop completion certificate

## Key Components

- **Layout System**: Responsive header, navigation, and sidebar
- **Progress Tracking**: Real-time completion monitoring across all sections
- **Interactive Widgets**: Live scoring, charts, and simulation tools
- **Export System**: Multiple format support for all generated content
- **Theme System**: Dark/light mode with system preference detection

## Customization

### Adding New Workshop Content

1. **Create new page** in `src/app/` directory
2. **Update navigation** in `src/components/navigation.tsx`
3. **Add to store** in `src/lib/store.ts` if new state is needed
4. **Update progress tracking** in the store

### Modifying the Design System

- **Colors**: Update CSS variables in `src/app/globals.css`
- **Components**: Modify or extend components in `src/components/ui/`
- **Layout**: Adjust responsive breakpoints in `src/components/layout.tsx`

### Adding New Interactive Tools

1. **Create component** in `src/components/`
2. **Add to store** if state management is needed
3. **Integrate with progress tracking**
4. **Add export functionality** if required

## File Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── part-1/           # Mindset module
│   ├── part-2/           # AI literacy modules
│   ├── part-3/           # Workflow automation
│   └── part-4/           # Resources and wrap-up
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   ├── layout.tsx        # Main layout wrapper
│   ├── header.tsx        # Top navigation bar
│   ├── navigation.tsx    # Left sidebar navigation
│   ├── sidebar.tsx       # Right sidebar with tools
│   └── logo.tsx          # COSTAATT branding
├── lib/                  # Utilities and state management
│   ├── store.ts          # Zustand store
│   └── utils.ts          # Helper functions
└── types/                # TypeScript type definitions
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions or support, please contact the COSTAATT development team.

---

**Built with ❤️ for COSTAATT Faculty Development**

# SayIt

An assistive (AAC) learning web application built with SvelteKit, TypeScript, and TailwindCSS. This project is designed to be deployed on Vercel and can also be packaged as a mobile app using Capacitor.

## 🚀 Features

- Built with SvelteKit 2.0
- TypeScript support
- TailwindCSS for styling
- Mobile app support via Capacitor
- End-to-end testing with Playwright
- Unit testing with Vitest
- ESLint and Prettier for code quality
- Vercel deployment ready

## 🛠️ Tech Stack

- **Frontend Framework**: SvelteKit 2.0
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Testing**: 
  - Playwright (E2E)
  - Vitest (Unit tests)
- **Mobile**: Capacitor
- **Deployment**: Vercel
- **Package Manager**: pnpm

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/sayit.git
cd sayit
```

2. Install dependencies:
```bash
pnpm install
```

## 🚀 Development

### Web Development
```bash
pnpm dev
```

### iOS Development
```bash
pnpm dev:ios
```

### Running Tests
```bash
# Run all tests
pnpm test

# Run E2E tests
pnpm test:e2e

# Run unit tests
pnpm test:unit
```

### Code Quality
```bash
# Format code
pnpm format

# Lint code
pnpm lint

# Type checking
pnpm check
```

## 📱 Mobile App Development

The project is configured to work with Capacitor for mobile app development. To build for iOS:

```bash
pnpm dev:ios
```

## 🚀 Deployment

The project is configured for deployment on Vercel. Simply push to your repository and Vercel will automatically deploy your changes.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
